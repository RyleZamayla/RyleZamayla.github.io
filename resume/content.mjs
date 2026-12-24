/*
 * Resume content for the four resume versions. Edit this file, then run `npm run resume`.
 *
 * Rules (checked by build.mjs, which fails the build if one is broken):
 *  - Every bullet has `proof`: a project slug and one of its milestone ids. The
 *    link printed after the bullet is built from these, so it always opens the
 *    right case study on rlx-dev.com, scrolled to that milestone.
 *  - Figures in bullets come from the project's stats, outcome or milestones in
 *    app/content/projects.ts. Never type a number here that isn't there.
 *  - Each track lists only the skills that matter for it (12–22 of the 34 in
 *    app/content/skills.ts), so every version reads as its own pitch.
 *  - Each track has a `feature` section of its own near the top. No milestone is
 *    used twice on the same resume.
 *  - No build durations ("in 12 days", "in 3 weeks"): bullets lead with the
 *    technology and what it does.
 *  - Each bullet has a short bold `lead` (what it is, in two to four words) so a
 *    reader can skim the left edge, then at most two lines of detail.
 */

import { badgeUrl, certifications as badges } from "../app/content/certifications.ts";
import { resumeVersions } from "../app/content/resumes.ts";

/** Shared header and history. Fill the empty fields; empty ones are left off the page. */
export const person = {
  name: "Joshua Ryle Zamayla Bracho",
  alias: "Ryle Zamayla",
  location: "Cagayan de Oro, Philippines",
  // Left empty on purpose: this file is in a public repo. Put your number in
  // resume/private.json instead (not committed): { "phone": "..." }
  phone: "",
};

/** Earlier roles and education come from your current resume, not from this repo. */
export const employer = {
  // The site never names the employer (see the "no private names" test). The
  // resume does, as your current one already does. Change it here if you'd rather not.
  name: "Engagis Inc.",
  role: "Systems Support & Integration Analyst",
  period: "Sep 2025 – Present",
};

export const earlierRoles = [
  {
    name: "Cerebro Diagnostic System",
    role: "Mid Level Developer",
    period: "Aug 2023 – Aug 2025",
    // One line per track, each told from that track's angle (all from your current resume).
    bullets: {
      "systems-integrator": ["Integrated MySQL, SQL Server and Interbase; ran DNS, SSL and SMS gateway setups; refactored legacy code."],
      "ai-implementation": ["Brought AI tooling into the development workflow, backed by unit and functional testing; managed MySQL, SQL Server and Interbase integration."],
      "fullstack-mobile": ["Refactored legacy code, ran unit and functional testing and mentored OJT trainees; managed MySQL, SQL Server and Interbase integration."],
    },
  },
  {
    name: "USTP Cagayan de Oro",
    role: "IT Instructor",
    period: "Aug 2024 – Jun 2025",
    bullets: ["Taught Systems Integration & Architecture, Web Systems and Programming 1."],
  },
];

export const freelance = {
  name: "Freelance",
  role: "Web & Mobile Developer",
  period: "Dec 2021 – Present",
  // From the site's "Freelance developer since 2021" achievement.
  intro: "Web and mobile software for clients on a project basis, plus my own products:",
};

export const education = {
  degree: "BS Information Technology, Information Systems (Cum Laude)",
  school: "University of Science and Technology of Southern Philippines",
  period: "2020 – 2024",
};

/** Credly badges come from the site's own list; the groups print one after the other. */
export const certifications = [
  {
    issuer: "Cisco Networking Academy",
    items: badges.map((b) => ({ text: `${b.title} (${b.issued.slice(0, 4)})`, href: badgeUrl(b) })),
  },
  { issuer: "Other", items: [{ text: "TOPCIT Level 2" }, { text: "Google I/O Extended 2024" }] },
];

/* ------------------------------------------------------------------------- */
/* Bullets: bold lead + action, system/stack and verified outcome.            */
/* ------------------------------------------------------------------------- */

const work = {
  opsIntegrations: {
    lead: "Business integrations",
    text: "Connected the Laravel / Livewire operations platform to OneDrive / SharePoint, Google Maps and NetSuite: retrying background uploads, cached travel-time lookups (fewer billed API calls) and NetSuite reconciliation, so operations and finance see the same job.",
    proof: ["field-operations-platform", "fo-reconcile"],
  },
  opsMcp: {
    lead: "AI access, done safely",
    text: "Built an MCP connector secured with Microsoft Entra ID, so AI assistants see operations data only as a signed-in user.",
    proof: ["field-operations-platform", "fo-mcp"],
  },
  opsFullStack: {
    lead: "Operations platform",
    text: "Develop the Laravel / Livewire platform behind tickets, deployments and bookings: a technician tracking API, retrying OneDrive uploads and sign-off PDFs rendered once.",
    proof: ["field-operations-platform", "fo-tracking-api"],
  },
  portalLink: {
    lead: "Portal-to-platform link",
    text: "Connected a Laravel / Filament client portal to the operations platform over a health-checked API, with Microsoft Graph email and feedback routed to the ops team.",
    proof: ["client-service-portal", "cp-connection"],
  },
  portalAutomation: {
    lead: "Feedback automation",
    text: "Client feedback in a Laravel / Filament portal becomes ops work items automatically; email goes through Microsoft Graph, and the platform link reports its own health.",
    proof: ["client-service-portal", "cp-feedback"],
  },
  portalFullStack: {
    lead: "Client portal",
    text: "Built a Laravel / Filament portal from scratch: two-factor accounts, ticket tracking and sign-off downloads, linked to the operations platform.",
    proof: ["client-service-portal", "cp-mfa"],
  },
  syncRebuild: {
    lead: "Offline sync, fixed at the root",
    text: "Found an app–server data-format drift in the Flutter / Drift technician app, then rebuilt sync as an ordered queue with a circuit breaker.",
    proof: ["field-technician-app", "fa-audit"],
  },
  syncFullStack: {
    lead: "Offline-first mobile",
    text: "Rebuilt Flutter / Drift sync after finding a data-format drift: an ordered queue instead of polling, a circuit breaker and a release-build guard.",
    proof: ["field-technician-app", "fa-queue"],
  },
  monitorProbes: {
    lead: "Monitoring",
    text: "Built a Laravel / Vue 3 monitor that checks five systems every minute (DNS, TLS and first-byte timing) and pulls every audit log into one timeline.",
    proof: ["systems-health-monitor", "hm-timing"],
  },
  monitorAttention: {
    lead: "Signals into action",
    text: "Built a Laravel / Vue 3 monitor that turns uptime, queue, certificate and log signals from five systems into one worst-first \"needs attention\" list, every minute.",
    proof: ["systems-health-monitor", "hm-attention"],
  },
  monitorAudit: {
    lead: "Tamper-evident audit",
    text: "Designed a shared audit standard for five systems: hash-chained records checked daily, so any altered, removed or inserted row raises a critical alert.",
    proof: ["systems-health-monitor", "hm-audit-chain"],
  },
  boardSso: {
    lead: "Single sign-on",
    text: "Put Entra ID SSO in front of a Laravel / Vue planner on IIS; access follows company groups, with field-level permissions checked on every save.",
    proof: ["floor-planning-board", "fb-sso"],
  },
  boardLocks: {
    lead: "Real-time collaboration",
    text: "Built live edit locks and presence for a shared Laravel / Vue planning board, and fixed a lock-contention bug that blocked other zones.",
    proof: ["floor-planning-board", "fb-locks"],
  },
  procurement: {
    lead: "Security hardening",
    text: "Added permission-based access, an audit trail, unguessable file uploads and fast SQLite tests in GitHub Actions to a Laravel / Livewire procurement app.",
    proof: ["procurement-workflow", "pw-access"],
  },
};

const builds = {
  gitsheet: {
    lead: "Gitsheet",
    text: "Zero-dependency Python tool that turns git history into NetSuite timesheets; monthly logging cut from 2–3 days to 3–4 hours (my estimate).",
    proof: ["time-tracker", "tt-engine"],
  },
  gitsheetMcp: {
    lead: "Gitsheet",
    text: "Python tool that turns git history into NetSuite timesheets, with a read-only MCP server so Claude drafts the monthly report; logging cut from 2–3 days to 3–4 hours (my estimate).",
    proof: ["time-tracker", "tt-mcp"],
  },
  taskforge: {
    lead: "TaskForge",
    text: "Python / PowerShell engine that applies JSON profiles to Windows Task Scheduler; unit-tested, with zero duplicates on re-run.",
    proof: ["taskforge", "tf-core"],
  },
  isbogiMaps: {
    lead: "ISBOGI",
    text: "Node.js / Leaflet transit pilot on OpenStreetMap, OSRM and Nominatim, with an offline map fallback and stale-data warnings.",
    proof: ["isbogi", "is-map"],
  },
  isbogiPrototype: {
    lead: "ISBOGI",
    text: "Research prototype in Node.js / Leaflet with zero installed packages: a simulated fleet API and 6 live test scenarios for user studies.",
    proof: ["isbogi", "is-admin"],
  },
  wais: {
    lead: "WAIS",
    text: "Offline Flutter / Riverpod / Drift money app with native Kotlin and SwiftUI widgets and 58 test files; widget update cut from 61 ms to 2 ms on 10,000 entries.",
    proof: ["wais", "ws-fast"],
  },
  sweltrack: {
    lead: "SwelTrack",
    text: "Multi-tenant Laravel / Livewire payroll for Philippine rules (SSS, PhilHealth, Pag-IBIG, BIR): tested premium rules, per-company isolation, duplicate-run protection.",
    proof: ["sweltrack", "sw-tenant"],
  },
};

/* ------------------------------------------------------------------------- */
/* The tracks. Ids and titles come from app/content/resumes.ts.              */
/* ------------------------------------------------------------------------- */

const title = (id) => resumeVersions.find((v) => v.id === id).title;

/* Extra bullets used by one track only. */
const signoff = {
  lead: "Digital sign-off across three systems",
  text: "Captured on the Flutter app (works with no signal), rendered once to PDF by the Laravel platform, delivered to clients through the Filament portal.",
  proof: ["field-operations-platform", "fo-signoff"],
};

export const tracks = [
  {
    id: "systems-integrator",
    title: title("systems-integrator"),
    summary:
      "Systems integrator who makes business systems talk to each other reliably: Microsoft 365, Entra ID, NetSuite, Google Maps and Firebase connected across six business systems, with offline-first sync, health checks and audit trails built in. Building software since December 2021.",
    stack: ["Microsoft Graph", "Entra ID SSO", "NetSuite", "Google Maps", "REST APIs", "Laravel", "Flutter"],
    // A compact list: one line per system connected.
    feature: {
      heading: "Integrations Delivered",
      style: "list",
      items: [
        { lead: "OneDrive / SharePoint", text: "background document uploads that retry on failure", proof: ["field-operations-platform", "fo-onedrive"] },
        { lead: "Microsoft Graph", text: "client-portal email sent through the company's Microsoft 365", proof: ["client-service-portal", "cp-graph"] },
        { lead: "Microsoft Entra ID", text: "single sign-on for a floor planner; access follows company groups", proof: ["floor-planning-board", "fb-sso"] },
        { lead: "NetSuite", text: "project reconciliation, so operations and finance see the same job", proof: ["field-operations-platform", "fo-reconcile"] },
        { lead: "Google Maps Distance Matrix", text: "cached travel-time lookups that cut billed API calls", proof: ["field-operations-platform", "fo-maps"] },
        { lead: "Firebase Cloud Messaging", text: "push notifications for new jobs on technicians' phones", proof: ["field-technician-app", "fa-push"] },
        { lead: "Platform-to-portal API", text: "health-checked link, so failures show as a status, not silence", proof: ["client-service-portal", "cp-connection"] },
        { lead: "MCP for AI assistants", text: "connector secured with Entra ID; data only as the signed-in user", proof: ["field-operations-platform", "fo-mcp"] },
      ],
    },
    work: [signoff, work.syncRebuild, work.monitorProbes, work.procurement],
    builds: [
      { lead: "Gitsheet", text: "Python bridge from git history to NetSuite timesheets, zero dependencies; monthly logging cut from 2–3 days to 3–4 hours (my estimate).", proof: ["time-tracker", "tt-engine"] },
      builds.taskforge,
      builds.isbogiMaps,
    ],
    skills: [
      ["Integrations", ["system-links", "m365", "sso", "netsuite", "maps", "mcp", "documents-pdf"]],
      ["Sync & reliability", ["offline-sync", "resilience", "monitoring", "push", "concurrency"]],
      ["Platforms", ["laravel", "livewire", "filament", "flutter", "vue"]],
      ["Security & automation", ["access-control", "hardening", "python", "windows-automation"]],
    ],
  },
  {
    id: "ai-implementation",
    title: title("ai-implementation"),
    summary:
      "Developer who connects AI assistants to real business data without opening security holes: MCP connectors behind Microsoft Entra ID, read-only access by design, and automation that turns days of manual work into hours. Building software since December 2021.",
    stack: ["MCP", "Claude", "Python", "Entra ID", "Microsoft Graph", "Laravel", "PowerShell"],
    feature: {
      heading: "AI & Automation Delivered",
      style: "bullets",
      items: [
        {
          lead: "Secure AI access to operations data",
          text: "MCP connector for the Laravel operations platform, secured with Microsoft Entra ID, so assistants act only as the signed-in user.",
          proof: ["field-operations-platform", "fo-mcp"],
        },
        {
          lead: "Read-only MCP server for Claude",
          text: "Four tools to list repositories and read pending or logged work, plus a command that drafts the monthly report; it can never change state.",
          proof: ["time-tracker", "tt-mcp"],
        },
        {
          lead: "Timesheet automation",
          text: "Gitsheet turns git history into ready-to-paste NetSuite entries; monthly logging cut from 2–3 days to 3–4 hours (my estimate).",
          proof: ["time-tracker", "tt-engine"],
        },
        {
          lead: "Signals into action",
          text: "Laravel / Vue 3 monitor that turns uptime, queue, certificate and log signals from five systems into one worst-first \"needs attention\" list, every minute.",
          proof: ["systems-health-monitor", "hm-attention"],
        },
      ],
    },
    work: [work.portalAutomation, work.syncRebuild, work.monitorAudit, work.procurement],
    builds: [builds.taskforge, builds.isbogiPrototype],
    skills: [
      ["AI & automation", ["mcp", "python", "windows-automation", "scripting", "git", "simulation"]],
      ["Integration & data", ["system-links", "m365", "sso", "netsuite", "domain-logic"]],
      ["Trust & reliability", ["access-control", "hardening", "monitoring", "resilience", "testing"]],
      ["Build", ["laravel", "vue", "node"]],
    ],
  },
  {
    id: "fullstack-mobile",
    title: title("fullstack-mobile"),
    summary:
      "Full-stack and mobile engineer who owns features from database to phone: Laravel and Vue platforms, offline-first Flutter apps, and the security work (SSO, audit trails, tenant isolation) that lets them run in production. Building software since December 2021.",
    stack: ["Laravel", "Livewire", "Filament", "Vue 3", "Flutter", "Drift / SQLite", "GitHub Actions"],
    // Own products first, with their stacks: the strongest proof for this track.
    feature: {
      heading: "Products Shipped",
      style: "bullets",
      items: [
        {
          lead: "WAIS (Flutter, Riverpod, Drift, Kotlin, SwiftUI)",
          text: "Offline money app with native home screen widgets and 58 test files; widget update cut from 61 ms to 2 ms on 10,000 entries.",
          proof: ["wais", "ws-fast"],
        },
        {
          lead: "SwelTrack (Laravel, Livewire, Alpine.js)",
          text: "Multi-tenant HR and payroll for Philippine rules (SSS, PhilHealth, Pag-IBIG, BIR): tested premium rules, per-company isolation, duplicate-run protection.",
          proof: ["sweltrack", "sw-tenant"],
        },
        {
          lead: "Gitsheet (Python, JavaScript)",
          text: "Zero-dependency local web app that turns git history into NetSuite timesheets; monthly logging cut from 2–3 days to 3–4 hours (my estimate).",
          proof: ["time-tracker", "tt-engine"],
        },
      ],
    },
    work: [work.opsFullStack, work.syncFullStack, work.monitorAudit, work.portalFullStack, work.boardLocks, work.procurement],
    builds: [],
    freelanceIntro: "Web and mobile software for clients on a project basis, plus the products above.",
    skills: [
      ["Backend", ["laravel", "livewire", "filament", "node", "domain-logic", "realtime"]],
      ["Mobile", ["flutter", "offline-sync", "local-first", "push", "device-security"]],
      ["Front end", ["vue", "vanilla-ui", "charts", "theming"]],
      ["Quality & security", ["testing", "concurrency", "hardening", "access-control", "sso"]],
    ],
  },
];

/** Languages, from the project stacks on the site (PHP from your current resume). */
export const languages = ["PHP", "Dart", "Python", "JavaScript", "TypeScript", "Kotlin", "SwiftUI", "SQL", "Bash", "PowerShell"];

/**
 * Shorter resume labels for the 34 site skills (ids from app/content/skills.ts).
 * Same skills, recruiter wording. The build checks every skill has one.
 */
export const skillLabels = {
  laravel: "Laravel",
  livewire: "Livewire",
  filament: "Filament",
  node: "Node.js",
  "domain-logic": "Payroll & business rules",
  realtime: "Real-time collaboration",
  resilience: "Queues & circuit breakers",
  monitoring: "Monitoring & health checks",
  flutter: "Flutter",
  "offline-sync": "Offline-first sync",
  "local-first": "SQLite / local-first data",
  push: "Push notifications",
  m365: "Microsoft 365 & Graph",
  maps: "Google Maps & OpenStreetMap",
  netsuite: "NetSuite",
  mcp: "MCP connectors",
  "system-links": "REST / system-to-system APIs",
  "documents-pdf": "PDF & digital sign-off",
  "device-security": "Biometric & passcode lock",
  sso: "Entra ID single sign-on",
  "access-control": "Access control & audit trails",
  hardening: "Security hardening",
  vue: "Vue 3",
  "vanilla-ui": "Dependency-free JavaScript UI",
  charts: "Charts & Excel export",
  localisation: "Localisation (English, Bisaya)",
  theming: "Dark / light theming",
  python: "Python",
  "windows-automation": "Windows automation",
  simulation: "Simulation & test tooling",
  git: "Git internals",
  testing: "Automated testing",
  concurrency: "Concurrency & locking",
  scripting: "Shell scripting",
};
