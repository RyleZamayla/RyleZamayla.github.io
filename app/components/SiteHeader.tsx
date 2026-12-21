import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { profile } from "../content/profile.ts";
import { useSectionSpy, type Section } from "../lib/sections.ts";
import { MotionToggle } from "./MotionToggle";

const links = [
  { to: "/#work", label: "Work" },
  { to: "/#about", label: "About" },
  { to: "/#skills", label: "Skills" },
  { to: "/#highlights", label: "Highlights" },
  { to: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const [section, setSection] = useState<Section | null>(null);
  const onSection = useCallback((s: Section | null) => setSection(s), []);
  useSectionSpy(pathname === "/", onSection);

  // Tell the page how tall the floating header is so anchor links land below it.
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // On a project page, "Work" is where you are.
  const here = pathname.startsWith("/projects") ? "/#work" : (section?.nav ?? null);
  return (
    <header ref={header} className="site-header">
      <div className="wrap site-header__inner">
        <Link to="/" viewTransition className="brand" aria-label={`${profile.name}, home`}>
          <span className="brand__mark" aria-hidden="true">
            RZ
          </span>
          <span className="brand__name">Ryle Zamayla</span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            {links.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className={here === s.to ? "is-here" : undefined} aria-current={here === s.to ? "location" : undefined}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__end">
          <MotionToggle />
          <Link className="btn btn--sm" viewTransition to={profile.resume.href}>
            Resume
          </Link>
        </div>
      </div>
    </header>
  );
}
