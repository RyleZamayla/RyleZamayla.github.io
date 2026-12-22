import { cv, resumeDocuments, resumeFiles } from "../content/resumes.ts";
import { pageMeta } from "../lib/meta.ts";

export function meta() {
  return pageMeta({
    title: "Resume and CV: RLX",
    description: "One-page resumes for systems integration, AI implementation and full-stack and mobile roles, plus a full curriculum vitae, as PDF or web page.",
    path: "/resume",
  });
}

export default function Resume() {
  return (
    <div className="wrap page-pad">
      <header className="page-head">
        <p className="eyebrow">Resume and CV</p>
        <h1>Pick the version that fits the role</h1>
        <p className="lede">
          Each resume is a single page; the curriculum vitae is the full record. Project items end with a small code such as ↗ fo-mcp: click it, or type rlx-dev.com/r/fo-mcp
          from a printed copy, to open its case study.
        </p>
      </header>
      <ul className="resumes" role="list">
        {resumeDocuments.map((v) => {
          const files = resumeFiles(v.id);
          const headingId = `resume-${v.id}`;
          return (
            <li key={v.id} className={`resumes__card glass${v.id === cv.id ? " resumes__card--wide" : ""}`}>
              <h2 id={headingId}>{v.title}</h2>
              <p>{v.forWho}</p>
              <p className="actions">
                <a className="btn btn--sm" href={files.pdf} download>
                  Download PDF<span className="sr-only">: {v.title}</span>
                </a>
                <a className="btn btn--sm btn--quiet" href={files.html}>
                  Read online<span className="sr-only">: {v.title}</span>
                </a>
              </p>
            </li>
          );
        })}
      </ul>
      <p className="resumes__note">
        The PDFs are tagged for screen readers. The web versions are plain, accessible HTML and print to the same pages.
      </p>
    </div>
  );
}
