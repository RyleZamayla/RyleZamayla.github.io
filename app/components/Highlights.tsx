import { useMemo, useState } from "react";
import { Link } from "react-router";
import { formatDate } from "../lib/format.ts";
import { EVIDENCE_LABEL, highlights, sortHighlights, type Highlight } from "../lib/highlights.ts";
import { useReveal } from "../hooks/useReveal.ts";

const KIND_LABEL = { main: "Company", side: "Personal" } as const;
const FIRST_PAGE = 6;

type Filter = "all" | "main" | "side";
type Sort = "recent" | "evidence";

/** The milestones behind a highlight, each linking to its spot on the project's timeline. */
function Proof({ h }: { h: Highlight }) {
  if (h.proof.length === 0) return <p className="hl__source">Source: {h.achievement.source}</p>;
  return (
    <details className="hl__proof">
      <summary>
        Show the proof <span>({h.proof.length} {h.proof.length === 1 ? "milestone" : "milestones"})</span>
      </summary>
      <ul>
        {h.proof.map((p) => (
          <li key={p.id}>
            <Link to={`/projects/${p.projectSlug}#${p.id}`}>{p.title}</Link>
            <small>
              {p.projectTitle} · {formatDate(p.date)}
            </small>
          </li>
        ))}
      </ul>
      <p className="hl__source">Source: {h.achievement.source}</p>
    </details>
  );
}

function HighlightCard({ h, i }: { h: Highlight; i: number }) {
  const a = h.achievement;
  return (
    <li className={`hl hl--${a.quest}`} style={{ "--i": i } as React.CSSProperties}>
      <div className="hl__top">
        <span className="hl__kind">{KIND_LABEL[a.quest]}</span>
        <span className={`evidence evidence--${h.evidence}`}>{EVIDENCE_LABEL[h.evidence]}</span>
      </div>
      <h3>{a.title}</h3>
      <p>{a.detail}</p>
      {h.projects.length > 0 && (
        <p className="hl__meta">
          {h.date && <time dateTime={h.date}>{formatDate(h.date)}</time>}
          {h.date && " · "}
          {h.projects.join(", ")}
        </p>
      )}
      <Proof h={h} />
    </li>
  );
}

/** Outcomes from the case studies, filterable and sortable, each with its receipts. */
export function Highlights() {
  const { ref, revealClass } = useReveal<HTMLDivElement>(0.05);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("recent");
  const [all, setAll] = useState(false);

  const counts = useMemo(
    () => ({
      all: highlights.length,
      main: highlights.filter((h) => h.achievement.quest === "main").length,
      side: highlights.filter((h) => h.achievement.quest === "side").length,
    }),
    [],
  );
  const shown = useMemo(() => sortHighlights(highlights.filter((h) => filter === "all" || h.achievement.quest === filter), sort), [filter, sort]);
  const visible = all ? shown : shown.slice(0, FIRST_PAGE);

  return (
    <div ref={ref} className={`highlights ${revealClass}`}>
      <div className="hl-controls reveal-item">
        <div className="seg" role="group" aria-label="Filter highlights">
          {(["all", "main", "side"] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setAll(false);
              }}
            >
              {f === "all" ? "All" : f === "main" ? "Company" : "Personal"} <span>{counts[f]}</span>
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Sort highlights">
          <button type="button" aria-pressed={sort === "recent"} onClick={() => setSort("recent")}>
            Newest
          </button>
          <button type="button" aria-pressed={sort === "evidence"} onClick={() => setSort("evidence")}>
            Most evidence
          </button>
        </div>
      </div>

      <ul className="hl-grid">
        {visible.map((h, i) => (
          <HighlightCard key={h.achievement.id} h={h} i={i} />
        ))}
      </ul>
      {shown.length > FIRST_PAGE && (
        <p className="hl-more">
          <button type="button" className="btn btn--quiet btn--sm" onClick={() => setAll((v) => !v)} aria-expanded={all}>
            {all ? "Show fewer" : `Show all ${shown.length}`}
          </button>
        </p>
      )}
    </div>
  );
}
