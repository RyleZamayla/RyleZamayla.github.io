export const profile = {
  name: "Joshua Ryle Zamayla Bracho",
  shortName: "Ryle",
  /** Short brand shown in browser tabs: RLX stands for Reduce Labor eXperience. */
  siteName: "RLX",
  tagline: "Web Developer, Mobile App Developer, Systems Integrator",
  intro:
    "A freelance developer since 2021, I build business systems end to end: Laravel back ends, Flutter apps that work offline, and integrations with Microsoft 365, Google Maps and NetSuite.",
  location: "Cagayan de Oro, Philippines",
  siteUrl: "https://rlx-dev.com",
  links: {
    github: "https://github.com/RyleZamayla",
    linkedin: "https://www.linkedin.com/in/joshua-ryle-bracho-5a7745304/",
    facebook: "https://www.facebook.com/RyleZamayla/",
    instagram: "https://www.instagram.com/rylezamayla/",
  },
  /** When Ryle started freelancing (December 2021), as shown on the site. */
  freelanceSince: "2021",
  /** The resume page: three one-page resumes and the full CV (see app/content/resumes.ts). */
  resume: { href: "/resume", label: "Resume & CV" },
  avatar: {
    src: "/profile.webp",
    width: 640,
    height: 800,
    alt: "Portrait of Joshua Ryle Zamayla Bracho (AI-generated)",
  },
  /** Quick facts on the home page. Everything here is in Ryle's own words. */
  character: [
    { label: "Role", value: "Systems Integrator" },
    { label: "Based in", value: "Cagayan de Oro" },
    { label: "Freelancing", value: "Since Dec 2021" },
    { label: "Hands-on", value: "Motorcycle teardown and engine builds + PC setups & configurations" },
    { label: "Sports", value: "Badminton, pickleball, table tennis, chess" },
    { label: "Status", value: "Defying the odds of my torn ACL and meniscus, accompanied by mild scoliosis" },
  ],
  // Stored in two parts and joined only when someone presses "Copy email",
  // so the address never appears in the page's HTML for scrapers to collect.
  emailParts: ["joshuaryle4107", "gmail.com"] as const,
};
