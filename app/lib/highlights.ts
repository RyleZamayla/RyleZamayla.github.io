import { achievements } from "../content/achievements.ts";
import { allMilestones } from "../content/projects.ts";
import type { Achievement } from "../content/types.ts";

/*
 * Highlights are the achievements with their receipts attached. How strongly
 * each one is backed is simply how many verified milestones point at it, so a
 * "strong" highlight is one with a lot of evidence, not one I decided to call
 * strong. Highlights that rest on my own account alone say so.
 */
export type Evidence = "self" | "some" | "solid" | "strong";
export const EVIDENCE_ORDER: Evidence[] = ["self", "some", "solid", "strong"];
export const EVIDENCE_LABEL: Record<Evidence, string> = {
  self: "Self-reported",
  some: "1–2 milestones",
  solid: "3 milestones",
  strong: "4+ milestones",
};

export function evidenceOf(a: Pick<Achievement, "evidence">): Evidence {
  const n = a.evidence.length;
  return n === 0 ? "self" : n <= 2 ? "some" : n === 3 ? "solid" : "strong";
}

export interface Proof {
  id: string;
  title: string;
  date: string;
  projectSlug: string;
  projectTitle: string;
}
export interface Highlight {
  achievement: Achievement;
  evidence: Evidence;
  proof: Proof[];
  /** The latest milestone behind it, if any. */
  date: string | null;
  projects: string[];
}

const index = new Map(allMilestones().map((m) => [m.milestone.id, m]));

export function highlightFor(a: Achievement): Highlight {
  const proof: Proof[] = a.evidence
    .map((id) => index.get(id))
    .filter((e): e is NonNullable<typeof e> => !!e)
    .map((e) => ({ id: e.milestone.id, title: e.milestone.title, date: e.milestone.date, projectSlug: e.project.slug, projectTitle: e.project.title }));
  return {
    achievement: a,
    evidence: evidenceOf(a),
    proof,
    date: proof.length ? proof.map((p) => p.date).sort().at(-1)! : null,
    projects: [...new Set(proof.map((p) => p.projectTitle))],
  };
}

export const highlights: Highlight[] = achievements.map(highlightFor);

/** Newest first (highlights with no dated proof last), or best-evidenced first. */
export function sortHighlights(list: Highlight[], by: "recent" | "evidence"): Highlight[] {
  const rank = (h: Highlight) => EVIDENCE_ORDER.indexOf(h.evidence);
  const recent = (a: Highlight, b: Highlight) => (b.date ?? "").localeCompare(a.date ?? "");
  return [...list].sort(by === "recent" ? (a, b) => recent(a, b) || rank(b) - rank(a) : (a, b) => rank(b) - rank(a) || recent(a, b) || b.proof.length - a.proof.length);
}
