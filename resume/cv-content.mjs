/*
 * Curriculum vitae content: the full record behind the one-page resumes.
 * Edit this file, then run `npm run resume -- --publish`.
 *
 * Name, contacts, jobs, degree, languages and badges come from content.mjs and
 * the site's own data. Project names, dates and stacks come from
 * app/content/projects.ts, and the skills list is every skill on the site, so
 * only the wording below is written by hand. The rules in content.mjs apply
 * here too, plus one: every project on the site must appear (build.mjs checks).
 *
 * This file and the published CV are public. Keep out the home address, and
 * list only referees who agreed to have their details online.
 */

export const summary =
  "Full-stack and mobile developer and systems integrator. I build Laravel and Vue platforms, offline-first Flutter apps, and the integrations between them and Microsoft 365, Entra ID, NetSuite and Google Maps, with access control, audit trails and automated tests built in. Freelancing since December 2021, a former IT instructor, and a Cum Laude graduate in Information Technology.";

export const stack = ["Laravel", "Livewire", "Vue 3", "Flutter", "Python", "Microsoft Graph", "Entra ID SSO", "NetSuite", "MCP"];

/** Company systems, printed under the current employer. Each bullet: [milestone id, lead, text]. */
export const employerIntro = "Develop, integrate and support six business systems, from the operations platform to the app technicians use on site.";

export const companyProjects = [
  {
    slug: "field-operations-platform",
    bullets: [
      ["fo-onedrive", "Microsoft 365", "Moved OneDrive / SharePoint uploads into background jobs that retry on failure."],
      ["fo-reconcile", "NetSuite", "Matched projects to their NetSuite records, so operations and finance see the same job."],
      ["fo-maps", "Google Maps", "Cached Distance Matrix travel-time lookups, which cut billed API calls."],
      ["fo-mcp", "AI access, done safely", "MCP connector behind Entra ID, so assistants see data only as a signed-in user."],
      ["fo-signoff", "Digital sign-off", "Built sign-off templates, stored signatures and PDFs that are rendered only once."],
      ["fo-tracking-api", "Mobile API", "Added a dedicated tracking API so the technician app can report job progress."],
      ["fo-kpi", "KPI scoring", "Reworked how support KPIs are synced and scored, so service reports stay consistent."],
    ],
  },
  {
    slug: "field-technician-app",
    bullets: [
      ["fa-audit", "Root-cause audit", "Found that app and server data formats had drifted apart, a silent data-loss risk."],
      ["fa-queue", "Ordered sync", "Replaced a polling lock with a first-in, first-out queue, so changes sync in order."],
      ["fa-breaker", "Circuit breaker", "Sync pauses when the server keeps failing, sparing the server and the battery."],
      ["fa-signoff", "Offline sign-off", "Templates are stored on the phone, so clients can sign with no signal."],
      ["fa-push", "Push notifications", "Firebase Cloud Messaging alerts technicians to new jobs."],
      ["fa-release-guard", "Release guard", "Release builds refuse development settings, so a misconfigured app never ships."],
    ],
  },
  {
    slug: "systems-health-monitor",
    bullets: [
      ["hm-timing", "Health checks", "Probes five systems every minute, timing DNS, connection, TLS and first byte."],
      ["hm-attention", "Signals into action", "Ranks uptime, queue, certificate and log signals in one worst-first list."],
      ["hm-audit-chain", "Tamper-evident audit", "Hash-chained audit records are checked daily; an altered, removed or inserted row raises a critical alert."],
      ["hm-log-sync", "One security timeline", "Reads every system's audit log through a read-only user, with a bookmark per table so retries never duplicate rows."],
      ["hm-widget", "Issue reporting", "A signed widget inside each system sends the page, recent errors and screenshots."],
    ],
  },
  {
    slug: "client-service-portal",
    bullets: [
      ["cp-mfa", "Controlled accounts", "Built user approval and two-factor sign-in for client accounts."],
      ["cp-tickets", "Self-service tickets", "Clients follow tickets, get notifications and download completed sign-offs."],
      ["cp-connection", "Health-checked link", "The API link to the operations platform reports its status, never failing silently."],
      ["cp-feedback", "Feedback automation", "Client feedback becomes work items for the operations team."],
      ["cp-graph", "Email", "Sends mail through Microsoft Graph, using the company's own Microsoft 365."],
    ],
  },
  {
    slug: "floor-planning-board",
    bullets: [
      ["fb-sso", "Single sign-on", "Entra ID sign-in, checked on every request; access follows company groups."],
      ["fb-fields", "Field-level permissions", "Every save is checked field by field, so teams change only what they own."],
      ["fb-locks", "Locks and presence", "Fixed a lock bug that blocked other zones; the board shows who is editing."],
      ["fb-audit", "Accountable support", "The audit log records the real user, even during impersonation."],
    ],
  },
  {
    slug: "procurement-workflow",
    bullets: [
      ["pw-access", "Access control", "Roles and permissions are defined in one repeatable source."],
      ["pw-audit", "Audit trail", "One trail across the whole app, so every change traces to a person."],
      ["pw-uploads", "Safer uploads", "Random file names and permission checks keep files from the wrong user."],
      ["pw-tests", "Automated tests", "Fast SQLite tests run in GitHub Actions without a database server."],
    ],
  },
];

/** Fuller versions of the earlier roles; keyed by the role's name in content.mjs. */
export const earlierBullets = {
  "Cerebro Diagnostic System": [
    "Managed MySQL, SQL Server and Interbase integration; set up DNS, SSL and SMS gateways.",
    "Refactored legacy code, ran unit and functional testing, and brought AI tooling into development.",
    "Mentored on-the-job trainees.",
  ],
};

export const personalProjects = [
  {
    slug: "wais",
    bullets: [
      ["ws-fast", "Performance", "Replaced repeated scans: widget updates went from 61 ms to 2 ms on 10,000 entries."],
      ["ws-widgets-ios", "Native widgets", "Home screen widgets in Kotlin (Android) and SwiftUI (iOS), fed by the Flutter app."],
      ["ws-lock", "Private by design", "Everything stays on the phone, behind a passcode, Face ID or fingerprint lock."],
      ["ws-network-guard", "Guarded promise", "A test fails if anything but exchange rates uses the network; 58 test files."],
      ["ws-workbook", "Excel export", "Exports a workbook with insights, using a small .xlsx writer built for the app."],
    ],
  },
  {
    slug: "sweltrack",
    bullets: [
      ["sw-tenant", "Tenant isolation", "Keeps each company's data separate and blocks duplicate payroll runs."],
      ["sw-premiums", "Tested pay rules", "Holiday and rest-day premiums, with SSS, PhilHealth, Pag-IBIG and BIR remittances."],
      ["sw-corrections", "Audited corrections", "Time-record changes follow one priced, approved path."],
    ],
  },
  {
    slug: "time-tracker",
    bullets: [
      ["tt-engine", "Commit engine", "Turns git history into NetSuite timesheets; monthly logging cut from 2–3 days to 3–4 hours (my estimate)."],
      ["tt-mcp", "Read-only MCP server", "Four tools let Claude read pending or logged work and draft the monthly report, without changing anything."],
      ["tt-hardening", "Hardening", "Blocks requests from other websites, with no third-party packages to patch."],
    ],
  },
  {
    slug: "isbogi",
    bullets: [
      ["is-sim", "Simulated fleet", "Node.js server with no installed packages simulates vans and seats on four routes."],
      ["is-map", "Live map", "Leaflet and OpenStreetMap, with an offline sketch and stale-data warnings."],
      ["is-admin", "User-study controls", "PIN-protected panel runs six repeatable test scenarios."],
    ],
  },
  {
    slug: "taskforge",
    bullets: [
      ["tf-core", "Profile engine", "Turns JSON profiles into Windows scheduled tasks, with no duplicates on re-run."],
      ["tf-tests", "Unit tests", "Behaviour is pinned down by tests before it touches a real machine."],
    ],
  },
];

/* From the previous CV (2024). */

export const academicProjects = [
  {
    name: "FacilityEase, reservations and room analytics",
    role: "Lead Developer, Database & UI/UX Designer",
    period: "Jan 2024",
    text: "Led the team behind the university's first online reservation platform, with QR scanning and room utilisation reports.",
  },
  {
    name: "Cagayan Education Supplies POS",
    role: "Web Developer",
    period: "Jun 2023",
    text: "Built a web-based point-of-sale system in object-oriented PHP with three teammates, for paperless transactions.",
  },
  {
    name: "Queueing system for the USTP IT faculty",
    role: "Front-End Mobile Developer",
    period: "Jun 2023",
    text: "Set up the mobile app and built its interface on real-time data shared by web, mobile and IoT devices.",
  },
  {
    name: "USTP SITE TechTalks",
    role: "Project Head, Script Writer & Proofreader",
    period: "Dec 2022",
    text: "Led a Society of Information Technology Enthusiasts team reporting technology news to the student body.",
  },
];

export const earlyWork = [
  ["Web development", "Worked with front-end teams on microservice and monolith systems; handled site design, content, branding and logos."],
  ["Mobile development", "Project head and lead programmer of a Twitter-style app in Flutter and Firebase."],
  ["Video and layout", "Freelance editing and layout design in Premiere Pro and Canva."],
  ["Tutoring", "Personalised lessons for junior and senior high school students."],
];

/** Printed after the degree from content.mjs. */
export const degreeHonours = [
  "ISDA Scholar; Dean's Lister in the first semester of 2020–2021, 2021–2022 and 2023–2024",
];

export const earlierEducation = [
  {
    name: "Immannuel Mission International School",
    course: "Senior High School, Humanities and Social Sciences",
    period: "2018 – 2020",
    honours: ["Valedictorian; Academic Excellence Award; Student Leader Award"],
  },
  {
    name: "Bukidnon National School of Home Industries",
    course: "Technical-Vocational, Computer Programming",
    period: "2014 – 2018",
    honours: [],
  },
];

/** Printed around the site's own skill groups. */
export const extraLanguages = ["Java"];
export const databases = ["MySQL", "SQL Server", "SQLite", "Interbase", "Firebase"];
export const alsoUsed = ["Tailwind CSS", "Bootstrap", "Premiere Pro", "Canva"];

/** Printed publicly, as on the previous CV (2024). */
export const references = [
  { name: "Angelica N. Salera", role: "Mid-Level Developer", org: "Wela Online Corp.", email: "angelica@wela.online" },
  { name: "Niño Niel B. Iroq", role: "Senior Lead Developer", org: "Syntactics Inc.", email: "niel@syntacticsinc.com" },
  { name: "Czar Jazer P. Macarambon", role: "Administrative Officer III", org: "City Scholarship Office", email: "czarjazermacarambon@gmail.com" },
];
