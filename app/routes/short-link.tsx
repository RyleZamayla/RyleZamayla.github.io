import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { allMilestones } from "../content/projects.ts";
import type { Route } from "./+types/short-link";
import NotFound from "./not-found";

/*
 * Short links printed on the resumes: /r/<milestone id> opens the case study
 * at that milestone. Typeable from paper; never indexed.
 */
function target(id: string | undefined) {
  const hit = allMilestones().find(({ milestone }) => milestone.id === id);
  return hit ? { to: `/projects/${hit.project.slug}#${hit.milestone.id}`, title: hit.project.title } : null;
}

export function meta({ params }: Route.MetaArgs) {
  const t = target(params.id);
  return [{ title: t ? `${t.title}: RLX` : "Page not found" }, { name: "robots", content: "noindex" }];
}

export default function ShortLink({ params }: Route.ComponentProps) {
  const t = target(params.id);
  const navigate = useNavigate();
  useEffect(() => {
    if (t) navigate(t.to, { replace: true });
  }, [t?.to, navigate]);

  if (!t) return <NotFound />;
  return (
    <div className="wrap page-pad">
      <p className="lede" role="status">
        Opening the case study… If nothing happens, <Link to={t.to}>go to {t.title}</Link>.
      </p>
    </div>
  );
}
