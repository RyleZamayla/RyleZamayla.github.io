/*
 * Verified badges, newest first. The home page (About) and every resume version
 * (resume/content.mjs) read this list, so a new badge is added once, here.
 * Titles are exactly as issued: these are Cisco Networking Academy course
 * badges, so don't shorten them to "CCNA certified".
 */
export interface Certification {
  id: string;
  title: string;
  issuer: string;
  /** ISO date. */
  issued: string;
  /** Badge id on Credly; the public page is built from it (see badgeUrl). */
  credlyId: string;
  /** Square badge image under public/. */
  image: string;
}

export const certifications: Certification[] = [
  {
    id: "cyberops-associate",
    title: "CyberOps Associate",
    issuer: "Cisco Networking Academy",
    issued: "2024-02-12",
    credlyId: "b9a0770b-00a8-4c95-8635-820d223b5c40",
    image: "/badges/cyberops-associate.webp",
  },
  {
    id: "ccna-ensa",
    title: "CCNA: Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
    issued: "2023-08-01",
    credlyId: "5b090311-5993-40a0-9400-57bf1b4446db",
    image: "/badges/ccna-enterprise-networking-security-and-automation.webp",
  },
  {
    id: "ccna-itn",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    issued: "2022-07-08",
    credlyId: "bbc61659-01a6-4f4d-9943-d37730fc786c",
    image: "/badges/ccna-introduction-to-networks.webp",
  },
];

/** The public Credly page where anyone can check a badge. */
export const badgeUrl = (c: Certification) => `https://www.credly.com/badges/${c.credlyId}/public_url`;
