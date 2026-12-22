// Builds the tailored resumes from resume/content.mjs, and the full CV from
// resume/cv-content.mjs on top of the same data.
//
//   npm run resume                Markdown, web/print HTML and tagged PDFs (one page per resume)
//   npm run resume -- --no-pdf    skip the PDFs (no Chrome needed)
//   npm run resume -- --publish   also copy the PDFs and HTML into public/ for /resume
//
// Markdown goes next to this file (resume-<track>.md, curriculum-vitae.md). HTML and PDFs go to
// resume/dist/, which is not committed. Every bullet's proof is checked against
// the site's own data, so a renamed project or milestone fails the build
// instead of printing a dead link.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { projects } from "../app/content/projects.ts";
import { skillGroups, skills } from "../app/content/skills.ts";
import { badgeUrl, certifications as badges } from "../app/content/certifications.ts";
import { profile } from "../app/content/profile.ts";
import { cv, resumeDocuments, resumeFiles, resumeVersions, shortLink } from "../app/content/resumes.ts";
import * as content from "./content.mjs";
import * as cvContent from "./cv-content.mjs";

// Private details (phone) live in resume/private.json, which git ignores.
const privatePath = new URL("./private.json", import.meta.url);
if (existsSync(privatePath)) Object.assign(content.person, JSON.parse(readFileSync(privatePath, "utf8")));

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "dist");
const wantPdf = !process.argv.includes("--no-pdf");
const publish = process.argv.includes("--publish");
const publicDir = join(here, "..", "public");

/* ---------- checks ---------- */

const strip = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const problems = [];
const bySlug = new Map(projects.map((p) => [p.slug, p]));
const skillById = new Map(skills.map((s) => [s.id, s]));
// Internal names the site must never publish (mirrors tests/content.test.ts, minus the
// employer, which a resume names on purpose).
const banned = /taskusgirls|flixio|floorline|procuremate|custodian|overwatch|luxottica|whistleblow|support-engagis/i;

function caseStudy([slug, milestoneId], where) {
  const project = bySlug.get(slug);
  if (!project) {
    problems.push(`${where}: no project "${slug}"`);
    return { url: profile.siteUrl, short: "", label: slug };
  }
  const milestone = project.phases.flatMap((ph) => ph.milestones).find((m) => m.id === milestoneId);
  if (!milestone) problems.push(`${where}: "${slug}" has no milestone "${milestoneId}"`);
  return {
    // Clicks go straight to the milestone; the printed short link redirects there too.
    url: `${profile.siteUrl}/projects/${slug}#${milestoneId}`,
    short: `${strip(profile.siteUrl)}${shortLink(milestoneId)}`,
    label: `Case study: ${project.title}, ${milestone?.title ?? milestoneId}`,
  };
}

const statesDuration = (text) => /\b\d+\s*(days?|weeks?)\b(?!\s*to)/i.test(text.replace(/2–3 days/g, ""));
const allBullets = (t) => [...(t.feature?.items ?? []), ...t.work, ...t.builds];
for (const t of content.tracks) {
  const listed = t.skills.flatMap(([, ids]) => ids);
  for (const id of listed) if (!skillById.has(id)) problems.push(`${t.id}: unknown skill "${id}"`);
  const dupes = listed.filter((id, i) => listed.indexOf(id) !== i);
  if (dupes.length) problems.push(`${t.id}: skills listed twice: ${dupes.join(", ")}`);
  if (listed.length < 12 || listed.length > 22) problems.push(`${t.id}: list 12–22 skills, not ${listed.length}`);
  if (!t.feature?.items?.length) problems.push(`${t.id}: needs a feature section of its own`);
  const proofs = allBullets(t).map((b) => b.proof?.[1]);
  const reused = proofs.filter((id, i) => proofs.indexOf(id) !== i);
  if (reused.length) problems.push(`${t.id}: milestone used twice on one resume: ${[...new Set(reused)].join(", ")}`);
  for (const b of allBullets(t)) {
    if (!b.lead) problems.push(`${t.id}: a bullet has no lead`);
    if (statesDuration(b.text)) problems.push(`${t.id}: build duration in "${b.text.slice(0, 50)}…"`);
  }
  for (const r of content.earlierRoles)
    if (!Array.isArray(r.bullets) && !r.bullets[t.id]) problems.push(`${t.id}: no ${r.name} line for this track`);
}
for (const s of skills) if (!content.skillLabels[s.id]) problems.push(`skillLabels has no label for "${s.id}"`);
const versionIds = resumeVersions.map((v) => v.id).sort().join();
if (versionIds !== content.tracks.map((t) => t.id).sort().join())
  problems.push(`tracks in content.mjs don't match app/content/resumes.ts (${versionIds})`);
// The CV is the full record: every project on the site, each milestone at most once.
const cvProjects = [...cvContent.companyProjects, ...cvContent.personalProjects];
for (const p of projects) if (cvProjects.filter((c) => c.slug === p.slug).length !== 1) problems.push(`cv: list project "${p.slug}" exactly once`);
for (const c of cvProjects) {
  if (!bySlug.has(c.slug)) problems.push(`cv: no project "${c.slug}"`);
  const ids = c.bullets.map(([id]) => id);
  if (new Set(ids).size !== ids.length) problems.push(`cv: "${c.slug}" uses a milestone twice`);
  for (const [id, , text] of c.bullets) {
    caseStudy([c.slug, id], "cv");
    if (statesDuration(text)) problems.push(`cv: build duration in "${text.slice(0, 50)}…"`);
  }
}
for (const name of Object.keys(cvContent.earlierBullets))
  if (!content.earlierRoles.some((r) => r.name === name)) problems.push(`cv: no earlier role "${name}"`);
const allText = JSON.stringify({ ...content, ...cvContent });
if (banned.test(allText)) problems.push(`content names an internal system: ${allText.match(banned)[0]}`);

if (problems.length) {
  console.error("resume: fix these first:\n  " + problems.join("\n  "));
  process.exit(1);
}

/* ---------- shared pieces ---------- */

const email = profile.emailParts.join("@");
const contacts = [
  { text: email, href: `mailto:${email}` },
  content.person.phone && { text: content.person.phone },
  { text: content.person.location },
  // LinkedIn and GitHub are linked from rlx-dev.com, so the header stays on one line.
  { text: strip(profile.siteUrl), href: profile.siteUrl },
].filter(Boolean);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Hyphenated words (Pag-IBIG, unit-tested) never break at the hyphen: a break there
// drops the hyphen from the PDF's text layer ("PagIBIG"), which ATS can't match.
const prose = (s) => esc(s).replace(/[\w.]+(?:-[\w.]+)+/g, (w) => `<span class="nw">${w}</span>`);
const skillName = (id) => content.skillLabels[id];
const codeOf = (b) => b.proof[1];
const roleBullets = (r, t) => (Array.isArray(r.bullets) ? r.bullets : r.bullets[t.id]);
const freelanceIntro = (t) => t.freelanceIntro ?? content.freelance.intro;
// The line that explains the codes.
const keyLine = () => {
  return `↗ codes open the case study at ${strip(profile.siteUrl)}/r/<code>`;
};

/* ---------- Markdown ---------- */

function markdown(t) {
  const L = [];
  L.push(`<!-- Generated by resume/build.mjs from resume/content.mjs. Edit those, not this file. -->`, "");
  L.push(`# ${content.person.name} (${content.person.alias})`, "");
  L.push(`**${t.title}**`, "");
  L.push(contacts.filter((c) => c.text !== content.person.phone).map((c) => (c.href ? `[${c.text}](${c.href})` : c.text)).join(" · "), "");
  L.push(`*${keyLine(t)}*`, "");
  L.push("## Summary", "", t.summary, "", `**Core stack:** ${t.stack.join(" · ")}`, "");
  if (t.feature) {
    L.push(`## ${t.feature.heading}`, "");
    for (const b of t.feature.items) {
      const c = caseStudy(b.proof, t.id);
      L.push(t.feature.style === "list" ? `- **${b.lead}** — ${b.text} [↗ ${codeOf(b)}](${c.url})` : `- **${b.lead}.** ${b.text} [↗ ${codeOf(b)}](${c.url})`);
    }
    L.push("");
  }
  L.push("## Experience", "");
  const job = (name, role, period) => L.push(`### ${name} — ${role}`, "", `*${period}*`, "");
  job(content.employer.name, content.employer.role, content.employer.period);
  for (const b of t.work) { const c = caseStudy(b.proof, t.id); L.push(`- **${b.lead}.** ${b.text} [↗ ${codeOf(b)}](${c.url})`); }
  L.push("");
  for (const r of content.earlierRoles) {
    job(r.name, r.role, r.period);
    for (const b of roleBullets(r, t)) L.push(`- ${b}`);
    L.push("");
  }
  job(content.freelance.name, content.freelance.role, content.freelance.period);
  L.push(`- ${freelanceIntro(t)}`);
  for (const b of t.builds) { const c = caseStudy(b.proof, t.id); L.push(`- **${b.lead}.** ${b.text} [↗ ${codeOf(b)}](${c.url})`); }
  L.push("", "## Skills", "");
  L.push(`- **Languages:** ${content.languages.join(", ")}`);
  for (const [group, ids] of t.skills) L.push(`- **${group}:** ${ids.map(skillName).join(" · ")}`);
  L.push("", "## Education & Certifications", "", `**${content.education.degree}** — ${content.education.school}, ${content.education.period}`, "");
  for (const g of content.certifications)
    L.push(`- **${g.issuer}:** ${g.items.map((c) => (c.href ? `[${c.text}](${c.href})` : c.text)).join(" · ")}`);
  L.push("");
  return L.join("\n");
}

/* ---------- CV: shared shaping ---------- */

const cvBullets = (c) => c.bullets.map(([id, lead, text]) => ({ lead, text, proof: [c.slug, id] }));
const cvPeriod = (p) => p.replace(" to now", " – Present");
const cvRoleBullets = (r) => cvContent.earlierBullets[r.name] ?? r.bullets;
const monthYear = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
/** Every skill on the site, in the site's own groups. */
const cvSkills = [
  ["Languages", [...content.languages, ...cvContent.extraLanguages]],
  ...skillGroups.map((g) => [g === "Frontend" ? "Front end" : g, skills.filter((s) => s.group === g).map((s) => skillName(s.id))]),
  ["Databases", cvContent.databases],
  ["Also used", cvContent.alsoUsed],
];
const cvCertifications = [
  ...badges.map((b) => ({ text: b.title, detail: `${b.issuer}, ${monthYear(b.issued)}`, href: badgeUrl(b) })),
  ...content.certifications.filter((g) => g.issuer === "Other").flatMap((g) => g.items),
];

function cvMarkdown() {
  const L = [`<!-- Generated by resume/build.mjs from resume/cv-content.mjs and resume/content.mjs. Edit those, not this file. -->`, ""];
  const list = (items) => L.push(...items.map((i) => `- ${i}`), "");
  const job = (r) => L.push(`### ${r.name} — ${r.role}`, "", `*${r.period}*`, "");
  const project = (c) => {
    const p = bySlug.get(c.slug);
    L.push(`#### [${p.title}](${profile.siteUrl}/projects/${p.slug})`, "", `*${cvPeriod(p.period)}* · ${p.stack.join(", ")}`, "");
    list(cvBullets(c).map((b) => `**${b.lead}.** ${b.text} [↗ ${codeOf(b)}](${caseStudy(b.proof, "cv").url})`));
  };
  L.push(`# ${content.person.name} (${content.person.alias})`, "", `**${cv.title}**`, "");
  L.push(contacts.filter((c) => c.text !== content.person.phone).map((c) => (c.href ? `[${c.text}](${c.href})` : c.text)).join(" · "), "");
  L.push("## Profile", "", cvContent.summary, "", `**Core stack:** ${cvContent.stack.join(" · ")}`, "", `*${keyLine()}*`, "");
  L.push("## Professional Experience", "");
  job(content.employer);
  L.push(cvContent.employerIntro, "");
  cvContent.companyProjects.forEach(project);
  for (const r of content.earlierRoles) { job(r); list(cvRoleBullets(r)); }
  job(content.freelance);
  L.push("Web and mobile software for clients on a project basis, plus the products below.", "", "## Own Products", "");
  cvContent.personalProjects.forEach(project);
  L.push("## Technical Skills", "");
  list(cvSkills.map(([g, items]) => `**${g}:** ${items.join(" · ")}`));
  L.push("## Education", "", `### ${content.education.degree}`, "", `*${content.education.school}, ${content.education.period}*`, "");
  list(cvContent.degreeHonours);
  for (const e of cvContent.earlierEducation) {
    L.push(`### ${e.course}`, "", `*${e.name}, ${e.period}*`, "");
    if (e.honours.length) list(e.honours);
  }
  L.push("## Certifications", "");
  list(cvCertifications.map((c) => (c.href ? `[${c.text}](${c.href})` : c.text) + (c.detail ? ` — ${c.detail}` : "")));
  L.push("## Academic Projects", "");
  for (const a of cvContent.academicProjects) { job(a); list([a.text]); }
  L.push("## Pre-Professional Experience", "");
  list(cvContent.earlyWork.map(([lead, text]) => `**${lead}.** ${text}`));
  L.push("## References", "");
  list(cvContent.references.map((r) => `**${r.name}** — ${r.role}, ${r.org} · [${r.email}](mailto:${r.email})`));
  return L.join("\n");
}

/* ---------- HTML (single column, real text, standard headings: ATS-safe) ---------- */

const css = readFileSync(join(here, "print.css"), "utf8");
// Head-and-shoulders crop of the site's portrait, inlined so each document stays one self-contained file.
const portrait = `data:image/jpeg;base64,${readFileSync(join(here, "portrait.jpg")).toString("base64")}`;

// Pieces both kinds of document use.
const link = (b) => {
  const c = caseStudy(b.proof, "html");
  // The visible text is the short address, so it can be typed from paper; the
  // accessible name starts with what it opens and still contains that text.
  // title gives sighted mouse users the same hint on hover.
  return ` <a class="cs" href="${esc(c.url)}" aria-label="${esc(`${c.label} (${c.short})`)}" title="${esc(c.label)}">${esc(codeOf(b))}</a>`;
};
const li = (b) => `<li><b class="lead">${esc(b.lead)}.</b> ${prose(b.text)}${link(b)}</li>`;
const job = (name, role, period) =>
  `<h3 class="job"><span class="org">${esc(name)}</span>${role ? `<span class="role">${esc(role)}</span>` : ""}<span class="when">${esc(period)}</span></h3>`;
const dots = (items) => items.map(esc).join('<span class="dot"> · </span>');
const plainList = (items) => (items.length ? `<ul>${items.map((i) => `<li>${prose(i)}</li>`).join("")}</ul>` : "");
const masthead = (title) => {
  const contactLine = contacts
    .map((c) => `<span class="ci">${c.href ? `<a href="${esc(c.href)}">${esc(c.text)}</a>` : esc(c.text)}</span>`)
    .join('<span class="sep"> | </span>');
  return `<header class="masthead">
<div class="masthead__text">
<h1>${esc(content.person.name)} <span class="alias">(${esc(content.person.alias)})</span></h1>
<p class="title">${esc(title)}</p>
<p class="contact">${contactLine}</p>
</div>
<img class="portrait" src="${portrait}" alt="${esc(profile.avatar.alt)}" width="376" height="470">
</header>`;
};

/** The reader around a document: toolbar, switcher and the sheet itself. */
function page(doc, main) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(content.person.name)} – ${esc(doc.id === cv.id ? doc.title : `${doc.title} – Resume`)}</title>
<style>${css}</style></head>
<body${doc.id === cv.id ? ' class="cv"' : ""}>
<a class="skip" href="#resume">Skip to the ${doc.id === cv.id ? "CV" : "resume"}</a>
<div class="reader-bar">
<div class="reader-bar__inner">
<a class="rbtn rbtn--exit" id="exit" href="${esc(profile.siteUrl)}/resume" aria-label="Close the reader (Esc)" title="Close the reader (Esc)"><svg viewBox="0 0 16 16" aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3 5 8l5 5"/></svg><span class="rbtn__label">Back</span></a>
<a class="brand" href="${esc(profile.siteUrl)}/resume" title="All resume versions and the CV"><span class="brand__badge" aria-hidden="true">RZ</span><span class="brand__text">Resume<span class="brand__sub"> · Ryle Zamayla</span></span></a>
<nav class="versions" aria-label="Resume versions and CV">
${resumeDocuments.map((v) => `<a href="${esc(resumeFiles(v.id).html.split("/").pop())}"${v.id === doc.id ? ' aria-current="page"' : ""}>${esc(v.short)}</a>`).join("\n")}
</nav>
<div class="reader-actions">
<button type="button" class="rbtn" onclick="window.print()">Print</button>
<a class="rbtn rbtn--primary" href="${esc(resumeFiles(doc.id).pdf.split("/").pop())}" download>Download PDF</a>
</div>
</div>
</div>
<main class="sheet" id="resume" tabindex="-1">
${main}
</main>
<script>
// Centre the current version in the tab strip without scrolling the page itself.
(() => {
  const strip = document.querySelector(".versions");
  const tab = strip?.querySelector("[aria-current]");
  if (tab) strip.scrollLeft = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
})();
// Leaving the reader. Switching versions replaces the current page instead of
// adding to history, so Back always leaves in one step. Where the visitor came
// from is remembered for the tab: if it was a page on this site, Back returns
// there (keeping its scroll position); otherwise it goes to the resume page.
(() => {
  const KEY = "resume-reader-from-site";
  const exit = document.getElementById("exit");
  // Served from a site (live or local preview): stay on that site.
  if (location.protocol.startsWith("http")) exit.href = new URL("/resume", location.origin).href;
  // Plain string checks: this script sits inside a template literal, which eats regex backslashes.
  const isReader = (u) => {
    const path = new URL(u).pathname;
    return path.includes("/resumes/") && path.endsWith(".html");
  };
  let from = null;
  try { from = document.referrer ? new URL(document.referrer) : null; } catch {}
  if (!from || !isReader(from.href)) {
    // Entered the reader just now: note whether it was from this site.
    sessionStorage.setItem(KEY, from && from.origin === location.origin ? "1" : "0");
  }
  const cameFromSite = sessionStorage.getItem(KEY) === "1";

  for (const tab of document.querySelectorAll(".versions a")) {
    tab.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab/window: leave alone
      e.preventDefault();
      location.replace(tab.href);
    });
  }

  const close = (e) => {
    e?.preventDefault();
    if (cameFromSite) history.back();
    else location.href = exit.href;
  };
  exit.addEventListener("click", close);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !e.defaultPrevented) close(e);
  });
})();
</script>
</body></html>`;
}

const resumeHtml = (t) =>
  page(t, `${masthead(t.title)}
<section><h2>Summary</h2><p>${prose(t.summary)}</p>
<p class="stack"><b>Core stack:</b> ${t.stack.map(esc).join('<span class="dot"> · </span>')}</p>
<p class="key">${esc(keyLine(t))}</p></section>
${t.feature ? `<section><h2>${esc(t.feature.heading)}</h2>
<ul class="${t.feature.style === "list" ? "feature feature--list" : "feature"}">${t.feature.items
  .map((b) => (t.feature.style === "list" ? `<li><b class="lead">${esc(b.lead)}</b> <span class="em">—</span> ${prose(b.text)}${link(b)}</li>` : li(b)))
  .join("")}</ul>
</section>` : ""}
<section><h2>Experience</h2>
${job(content.employer.name, content.employer.role, content.employer.period)}
<ul>${t.work.map(li).join("")}</ul>
${content.earlierRoles.map((r) => job(r.name, r.role, r.period) + `<ul>${roleBullets(r, t).map((b) => `<li>${prose(b)}</li>`).join("")}</ul>`).join("\n")}
${job(content.freelance.name, content.freelance.role, content.freelance.period)}
<ul><li>${esc(freelanceIntro(t))}</li>${t.builds.map(li).join("")}</ul>
</section>
<section><h2>Skills</h2>
<div class="skills">
<p class="skill"><b>Languages:</b> <span>${content.languages.map(esc).join('<span class="dot"> · </span>')}</span></p>
${t.skills.map(([g, ids]) => `<p class="skill"><b>${esc(g)}:</b> <span>${ids.map((id) => esc(skillName(id))).join('<span class="dot"> · </span>')}</span></p>`).join("\n")}
</div>
</section>
<section><h2>Education &amp; Certifications</h2>
<h3 class="job"><span class="org">${esc(content.education.degree)}</span><span class="when">${esc(content.education.period)}</span></h3>
<p class="school">${esc(content.education.school)}</p>
<p>${content.certifications
  .map((g) => `<b>${esc(g.issuer)}:</b> ${g.items.map((c) => (c.href ? `<a href="${esc(c.href)}">${esc(c.text)}</a>` : esc(c.text))).join('<span class="dot"> · </span>')}`)
  .join('<span class="dot"> | </span>')}</p>
</section>`);

function cvHtml() {
  const project = (c) => {
    const p = bySlug.get(c.slug);
    return `<h4 class="project"><a class="org" href="${esc(`${profile.siteUrl}/projects/${p.slug}`)}">${esc(p.title)}</a><span class="when">${esc(cvPeriod(p.period))}</span></h4>
<p class="uses">${dots(p.stack)}</p>
<ul>${cvBullets(c).map(li).join("")}</ul>`;
  };
  return page(cv, `${masthead(cv.title)}
<section><h2>Profile</h2><p>${prose(cvContent.summary)}</p>
<p class="stack"><b>Core stack:</b> ${dots(cvContent.stack)}</p>
<p class="key">${esc(keyLine())}</p></section>
<section><h2>Professional Experience</h2>
${job(content.employer.name, content.employer.role, content.employer.period)}
<p>${prose(cvContent.employerIntro)}</p>
${cvContent.companyProjects.map(project).join("\n")}
${content.earlierRoles.map((r) => job(r.name, r.role, r.period) + plainList(cvRoleBullets(r))).join("\n")}
${job(content.freelance.name, content.freelance.role, content.freelance.period)}
<p>Web and mobile software for clients on a project basis, plus the products below.</p>
</section>
<section><h2>Own Products</h2>
${cvContent.personalProjects.map(project).join("\n")}
</section>
<section><h2>Technical Skills</h2>
<div class="skills">
${cvSkills.map(([g, items]) => `<p class="skill"><b>${esc(g)}:</b> <span>${items.map(prose).join('<span class="dot"> · </span>')}</span></p>`).join("\n")}
</div>
</section>
<section><h2>Education</h2>
${job(content.education.degree, "", content.education.period)}
<p class="school">${esc(content.education.school)}</p>
${plainList(cvContent.degreeHonours)}
${cvContent.earlierEducation.map((e) => `${job(e.course, "", e.period)}<p class="school">${esc(e.name)}</p>${plainList(e.honours)}`).join("\n")}
</section>
<section><h2>Certifications</h2>
<ul>${cvCertifications.map((c) => `<li>${c.href ? `<a href="${esc(c.href)}">${esc(c.text)}</a>` : esc(c.text)}${c.detail ? ` <span class="em">— ${esc(c.detail)}</span>` : ""}</li>`).join("")}</ul>
</section>
<section><h2>Academic Projects</h2>
${cvContent.academicProjects.map((a) => job(a.name, a.role, a.period) + plainList([a.text])).join("\n")}
</section>
<section><h2>Pre-Professional Experience</h2>
<ul>${cvContent.earlyWork.map(([lead, text]) => `<li><b class="lead">${esc(lead)}.</b> ${prose(text)}</li>`).join("")}</ul>
</section>
<section class="refs"><h2>References</h2>
${cvContent.references.map((r) => `<h3 class="job"><span class="org">${esc(r.name)}</span><span class="role">${esc(r.role)}, ${esc(r.org)}</span></h3>
<p><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></p>`).join("\n")}
</section>`);
}

/* ---------- PDF via headless Chrome ---------- */

function findChrome() {
  const candidates = [
    process.env.CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ];
  return candidates.find((c) => c && existsSync(c));
}

function pdf(htmlPath, pdfPath, chrome) {
    // Tagged PDF with a heading outline, so screen readers get structure, not just text.
  const args = ["--headless", "--disable-gpu", "--no-pdf-header-footer", "--export-tagged-pdf", "--generate-pdf-document-outline"];
  execFileSync(chrome, [...args, `--print-to-pdf=${pdfPath}`, pathToFileURL(htmlPath).href], {
    stdio: "ignore",
  });
  const raw = readFileSync(pdfPath, "latin1");
  const pages = (raw.match(/\/Type\s*\/Page\b/g) ?? []).length;
  return { pages, tagged: raw.includes("/StructTreeRoot") };
}

/* ---------- write ---------- */

mkdirSync(dist, { recursive: true });
const chrome = wantPdf ? findChrome() : null;
if (wantPdf && !chrome) console.warn("resume: no Chrome found (set CHROME=/path/to/chrome); skipping PDFs.");
if (!content.person.phone) console.log("resume: no phone in resume/private.json, so it is left off.");

let overflow = false;
const outputs = [
  ...content.tracks.map((t) => ({ id: t.id, md: `resume-${t.id}.md`, markdown: markdown(t), html: resumeHtml(t), onePage: true })),
  { id: cv.id, md: `${cv.id}.md`, markdown: cvMarkdown(), html: cvHtml(), onePage: false },
];
for (const t of outputs) {
  const md = join(here, t.md);
  const files = resumeFiles(t.id);
  const htmlFile = join(dist, files.html.split("/").pop());
  writeFileSync(md, t.markdown);
  writeFileSync(htmlFile, t.html);
  // The reader's script is built inside a template string; make sure it still parses.
  for (const [, code] of readFileSync(htmlFile, "utf8").matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    try {
      new Function(code);
    } catch (err) {
      console.error(`resume: the reader script in ${t.id} doesn't parse: ${err.message}`);
      process.exit(1);
    }
  }
  let note = "";
  if (chrome) {
    const out = join(dist, files.pdf.split("/").pop());
    const { pages, tagged } = pdf(htmlFile, out, chrome);
    note = `, PDF ${pages} page${pages === 1 ? "" : "s"}${tagged ? ", tagged" : ", NOT tagged"}`;
    if (t.onePage && pages !== 1) overflow = true;
    if (publish) {
      mkdirSync(join(publicDir, "resumes"), { recursive: true });
      copyFileSync(out, join(publicDir, files.pdf));
      copyFileSync(htmlFile, join(publicDir, files.html));
      // The old address keeps working for links already out there.
      if (t.id === resumeVersions[0].id) copyFileSync(out, join(publicDir, "Bracho_Joshua_Ryle_Resume.pdf"));
    }
  }
  console.log(`resume: ${t.id}${note}`);
}
if (overflow) {
  console.error("resume: a resume runs past one page; shorten its bullets in content.mjs.");
  process.exit(1);
}
if (publish && !chrome) {
  console.error("resume: --publish needs the PDFs, and no Chrome was found.");
  process.exit(1);
}
if (publish) console.log("resume: published to public/resumes/");
