import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { badgeUrl, certifications } from "../content/certifications.ts";
import { profile } from "../content/profile.ts";
import { projects } from "../content/projects.ts";
import { skills } from "../content/skills.ts";
import { formatDate } from "../lib/format.ts";
import { highlights } from "../lib/highlights.ts";
import type { Project } from "../content/types.ts";
import { useReveal } from "../hooks/useReveal.ts";
import { Contact } from "./Contact";
import { Highlights } from "./Highlights";
import { Loadout } from "./Loadout";
import { ProductThumb } from "./ProductThumb";
import { SkillTree } from "./SkillTree";

/*
 * The home page: one continuous scroll in six sections. Each section's
 * heading block and content rise into place as they arrive; everything is in
 * the static HTML and simply visible without JavaScript or with motion off.
 */
const personal = projects.filter((p) => p.kind === "personal");
const company = projects.filter((p) => p.kind === "professional");
const vars = (o: Record<string, string | number>) => o as CSSProperties;

function Section({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  const { ref, revealClass } = useReveal<HTMLElement>(0.05);
  return (
    <section ref={ref} id={id} data-scroll className={`section ${className} ${revealClass}`} aria-labelledby={`${id}-heading`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

function SectionHead({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="section__head">
      <p className="eyebrow reveal-item">{eyebrow}</p>
      {typeof title === "string" ? (
        // word by word, so the heading can fill in as you scroll to it
        <h2 id={`${id}-heading`} className="section__title section__title--words reveal-item" style={vars({ "--i": 1, "--n": title.split(" ").length })}>
          {title.split(" ").map((w, i, all) => (
            <span key={i} className="w" style={vars({ "--w": i })}>
              {w}
              {i < all.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>
      ) : (
        <h2 id={`${id}-heading`} className="section__title reveal-item" style={vars({ "--i": 1 })}>
          {title}
        </h2>
      )}
      {children && (
        <div className="section__lede reveal-item" style={vars({ "--i": 2 })}>
          {children}
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
export function Hero() {
  const { ref, revealClass } = useReveal<HTMLElement>();
  const role = profile.character.find((c) => c.label === "Role")?.value ?? profile.tagline;
  return (
    <section ref={ref} id="top" data-scroll className={`hero ${revealClass}`} aria-labelledby="top-heading">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker reveal-item">
            <span className="hero__pulse" aria-hidden="true" />
            {profile.location}
            <span className="hero__kicker-more">
              <span aria-hidden="true">·</span> Freelancing since {profile.freelanceSince}
            </span>
          </p>
          <h1 id="top-heading" className="hero__title reveal-item" style={vars({ "--i": 1 })}>
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true">
              Ryle <span className="hero__title-soft">Zamayla</span>
            </span>
          </h1>
          <p className="hero__tag reveal-item" style={vars({ "--i": 2 })}>
            Web. Mobile. <span>Wired together.</span>
          </p>
          <p className="hero__intro reveal-item" style={vars({ "--i": 3 })}>
            {profile.intro}
          </p>
          <p className="actions reveal-item" style={vars({ "--i": 4 })}>
            <a className="btn" href="#work">
              View my work
            </a>
            <Link className="btn btn--quiet" viewTransition to={profile.resume.href}>
              <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 2h5l3 3v9H4z" />
                <path d="M9 2v3h3M6 8.5h4M6 11h4" />
              </svg>
              {profile.resume.label}
            </Link>
          </p>
        </div>

        <figure className="portrait reveal-item" style={vars({ "--i": 2 })}>
          <span className="portrait__glow" aria-hidden="true" />
          <span className="portrait__frame">
            <img src={profile.avatar.src} width={profile.avatar.width} height={profile.avatar.height} alt={profile.avatar.alt} fetchPriority="high" />
            <figcaption className="portrait__caption">
              <b>Ryle Zamayla</b>
              <span>{role}</span>
            </figcaption>
          </span>
        </figure>

        <ul className="hero__stats glass reveal-item" style={vars({ "--i": 5 })} aria-label="At a glance">
          <li>
            <b>{profile.freelanceSince}</b>
            <span>Freelancing since</span>
          </li>
          <li>
            <b>{projects.length}</b>
            <span>Projects with case studies</span>
          </li>
          <li>
            <b>{company.length}</b>
            <span>Company systems</span>
          </li>
          <li>
            <b>{skills.length}</b>
            <span>Skills, each with proof</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
export function About() {
  const facts = profile.character.filter((c) => ["Role", "Based in", "Freelancing"].includes(c.label));
  return (
    <Section id="about">
      <SectionHead id="about" eyebrow="About" title="Lazy by design.">
        <p className="lede">
          Every tool I build is one less chore in my day. That&rsquo;s how a month of timesheets became an afternoon.
        </p>
      </SectionHead>

      <div className="bento">
        <article className="bento__card bento__card--proof glass reveal-item">
          <p className="card-label">Proof of work</p>
          <h3>Two builds I&rsquo;d stake my name on.</h3>
          <p>
            <Link to="/projects/sweltrack">SwelTrack</Link> is the most intricate system I&rsquo;ve built, where one payroll
            bug could cost real money. The other is the <Link to="/projects/field-operations-platform">operations platform</Link>{" "}
            I work on at my job, now used across the company&rsquo;s operations and making routine work run noticeably
            smoother.
          </p>
          <p>
            Freelancing since {profile.freelanceSince} taught me to build what I wish existed. <Link to="/projects/wais">WAIS</Link>{" "}
            keeps my money on my own phone, and <Link to="/projects/isbogi">ISBOGI</Link> is a live van-arrival pilot I built to
            test with real commuters.
          </p>
        </article>

        <article className="bento__card bento__card--facts glass reveal-item" style={vars({ "--i": 1 })}>
          <p className="card-label">Quick facts</p>
          <dl className="facts">
            {facts.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>{c.value}</dd>
              </div>
            ))}
          </dl>
          <p className="facts__links">
            <a href={profile.links.linkedin} rel="me">
              LinkedIn
            </a>
            <a href={profile.links.github} rel="me">
              GitHub
            </a>
            <Link viewTransition to={profile.resume.href}>
              {profile.resume.label}
            </Link>
          </p>
        </article>

        <article className="bento__card bento__card--certs glass reveal-item" style={vars({ "--i": 2 })}>
          <p className="card-label">Certifications</p>
          <h3>Badges you can check.</h3>
          <ul className="certs" role="list">
            {certifications.map((c) => (
              <li key={c.id}>
                <a href={badgeUrl(c)}>
                  <img src={c.image} width={320} height={320} alt="" loading="lazy" />
                  <span className="certs__text">
                    <b>{c.title}</b>
                    <span>{c.issuer}</span>
                    <span>
                      Issued <time dateTime={c.issued}>{formatDate(c.issued)}</time>
                    </span>
                    <span className="certs__verify">Verify on Credly</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </article>

        <article className="bento__card bento__card--off glass reveal-item" style={vars({ "--i": 3 })}>
          <div className="off__text">
            <p className="card-label">Off the clock</p>
            <h3>Pull requests out, pistons in.</h3>
            <p>
              Off duty I&rsquo;m tearing down motorcycles, building engines and tuning PCs until they purr. The rest of the
              time it&rsquo;s racquets and paddles: badminton and pickleball competitively, plus table tennis, and chess for
              the long game.
            </p>
          </div>
          <Loadout />
        </article>
      </div>
    </Section>
  );
}

/* ---------------- Work ---------------- */
function WorkCard({ project, i }: { project: Project; i: number }) {
  const to = `/projects/${project.slug}`;
  return (
    <li className="work-card glass" data-scroll data-tilt style={vars({ "--i": i })}>
      <span className="work-card__glare" aria-hidden="true" />
      <div className="work-card__media">
        <ProductThumb project={project} />
      </div>
      <div className="work-card__body">
        <p className="work-card__meta">{project.period}</p>
        <h4 className="work-card__title">
          <Link viewTransition to={to} className="work-card__link">
            {project.title}
          </Link>
        </h4>
        <p className="work-card__tag">{project.tagline}</p>
        <p className="work-card__result">
          <span>Result</span>
          {project.outcome}
        </p>
        <ul className="stack" aria-label="Built with">
          {project.stack.slice(0, 4).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <span className="work-card__cta arrow-link" aria-hidden="true">
          Case study
        </span>
      </div>
    </li>
  );
}

function WorkGroup({ title, note, list }: { title: string; note: string; list: Project[] }) {
  return (
    <div className="work-group">
      <div className="work-group__head">
        <h3>
          {title} <span className="work-group__count">{list.length}</span>
        </h3>
        <p>{note}</p>
      </div>
      <ul className="work-grid">
        {list.map((p, i) => (
          <WorkCard key={p.slug} project={p} i={i} />
        ))}
      </ul>
    </div>
  );
}

export function Work() {
  return (
    <Section id="work">
      <SectionHead id="work" eyebrow="Selected work" title="Built, shipped and documented.">
        <p className="lede">
          Every project has a case study, and every claim in it links to the commit or build behind it.
        </p>
      </SectionHead>
      <WorkGroup
        title="Personal projects"
        note="Built because I wanted them to exist. Real screens on sample data."
        list={personal}
      />
      <WorkGroup
        title="Company systems"
        note="Systems I work on in my job. Their code and screens are private, so they appear under generic names, as illustrations, described from commit history."
        list={company}
      />
      <p className="work-more">
        <Link to="/projects" viewTransition className="btn btn--quiet">
          Browse every project with its timeline
        </Link>
      </p>
    </Section>
  );
}

/* ---------------- Skills ---------------- */
export function Skills() {
  return (
    <Section id="skills">
      <SectionHead id="skills" eyebrow="Skills" title="Skills, with receipts.">
        <p className="lede">No self-rated stars: one level is one verified milestone from the case studies.</p>
      </SectionHead>
      <SkillTree />
    </Section>
  );
}

/* ---------------- Highlights ---------------- */
export function HighlightsSection() {
  return (
    <Section id="highlights">
      <SectionHead id="highlights" eyebrow="Highlights" title="What changed, and the proof.">
        <p className="lede">
          {highlights.length} outcomes from the case studies. Open any of them to see the milestones behind it.
        </p>
      </SectionHead>
      <Highlights />
    </Section>
  );
}

/* ---------------- Contact ---------------- */
export function ContactSection() {
  return (
    <Section id="contact" className="section--contact">
      <Contact />
    </Section>
  );
}
