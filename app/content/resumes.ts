/*
 * The resume versions offered on /resume. The content of each lives in
 * resume/content.mjs; `npm run resume -- --publish` writes the files below.
 */
export interface ResumeVersion {
  id: string;
  title: string;
  /** Short name for the version switcher in the online reader. */
  short: string;
  /** Who this version is written for, shown on the /resume page. */
  forWho: string;
}

/** The first version is the default: it is also served at the old single-resume address. */
export const resumeVersions: ResumeVersion[] = [
  {
    id: "systems-integrator",
    short: "Systems Integrator",
    title: "Systems Integrator",
    forWho: "Microsoft 365, Entra ID, NetSuite and Google Maps integrations, offline sync and system-to-system APIs.",
  },
  {
    id: "ai-implementation",
    short: "AI Implementation",
    title: "AI Implementation Specialist",
    forWho: "MCP connectors for AI assistants, secure data access, workflow automation and internal tooling.",
  },
  {
    id: "fullstack-mobile",
    short: "Full-Stack & Mobile",
    title: "Full-Stack & Mobile Software Engineer",
    forWho: "Laravel, Vue and Flutter delivered end to end, with security hardening and multi-tenant isolation.",
  },
];

/** Where the published files live under public/. */
export const resumeFiles = (id: string) => ({
  pdf: `/resumes/Bracho_Joshua_Ryle_Resume_${id}.pdf`,
  html: `/resumes/${id}.html`,
});

/** Short, typeable links printed on the resumes: /r/<milestone id>. */
export const shortLink = (milestoneId: string) => `/r/${milestoneId}`;
