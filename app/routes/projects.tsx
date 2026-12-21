import { ProjectTabs } from "../components/ProjectTabs";
import { projects } from "../content/projects.ts";
import { pageMeta } from "../lib/meta.ts";

export function meta() {
  return pageMeta({
    title: "Projects: RLX",
    description: "Personal and company projects in Laravel, Flutter, Python and Node.js, with development timelines.",
    path: "/projects/",
  });
}

export default function Projects() {
  return (
    <div className="wrap page-pad">
      <header className="page-head">
        <p className="eyebrow">Work</p>
        <h1>Projects</h1>
        <p className="lede">Each one has a case study and a timeline, and every milestone links to the commit or build behind it.</p>
      </header>
      <ProjectTabs projects={projects} featureFirst />
    </div>
  );
}
