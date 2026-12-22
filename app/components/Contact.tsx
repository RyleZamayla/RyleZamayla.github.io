import { useState } from "react";
import { Link } from "react-router";
import { profile } from "../content/profile.ts";

type Status = { kind: "idle" } | { kind: "copied" } | { kind: "shown"; email: string };

const channels = [
  { label: "LinkedIn", note: "Work history", href: profile.links.linkedin },
  { label: "GitHub", note: "Code and older projects", href: profile.links.github },
  { label: "Facebook", note: "Say hello", href: profile.links.facebook },
  { label: "Instagram", note: "Life outside the code", href: profile.links.instagram },
];

/** The closing panel: copy the email address, grab the resume, or pick a channel. */
export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function copyEmail() {
    // The address is stored in two parts and only joined here, so it never sits in the page's HTML.
    const email = profile.emailParts.join("@");
    try {
      await navigator.clipboard.writeText(email);
      setStatus({ kind: "copied" });
    } catch {
      // Clipboard can be blocked (permissions, older browsers): show it instead.
      setStatus({ kind: "shown", email });
    }
  }

  return (
    <div className="contact glass">
      <div className="contact__glow" aria-hidden="true" />
      <div className="contact__main">
        <p className="eyebrow reveal-item">Contact</p>
        <h2 id="contact-heading" className="section__title reveal-item" style={{ "--i": 1 } as React.CSSProperties}>
          Have something that needs building?
        </h2>
        <p className="lede reveal-item" style={{ "--i": 2 } as React.CSSProperties}>
          If something here looks like what you need, let&rsquo;s talk. The one-page resumes are the short version; the CV is the full one.
        </p>
        <p className="actions reveal-item" style={{ "--i": 3 } as React.CSSProperties}>
          <button type="button" className="btn" onClick={copyEmail}>
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
              <rect x="2" y="3.5" width="12" height="9" rx="2" />
              <path d="m2.5 4.5 5.5 4 5.5-4" />
            </svg>
            {status.kind === "copied" ? "Email copied" : "Copy my email"}
          </button>
          <Link className="btn btn--quiet" viewTransition to={profile.resume.href}>
            {profile.resume.label}
          </Link>
          <Link className="btn btn--quiet" viewTransition to="/projects">
            All projects
          </Link>
        </p>
        <p className="contact__status" aria-live="polite">
          {status.kind === "copied" && "Copied to your clipboard."}
          {status.kind === "shown" && (
            <>
              Couldn&rsquo;t reach your clipboard. My email is <a href={`mailto:${status.email}`}>{status.email}</a>
            </>
          )}
        </p>
        <noscript>
          <p>Copying the email needs JavaScript. You can reach me on LinkedIn instead.</p>
        </noscript>
      </div>

      <ul className="channels reveal-item" style={{ "--i": 3 } as React.CSSProperties} aria-label="Elsewhere">
        {channels.map((c) => (
          <li key={c.label}>
            <a href={c.href} rel="me">
              <b>{c.label}</b>
              <span>{c.note}</span>
              <i aria-hidden="true">↗</i>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
