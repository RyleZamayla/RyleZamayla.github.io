import { useEffect } from "react";

/*
 * The home page is one scrolling page in six sections. This list drives the
 * header's "you are here" highlight; `nav` is the header link that lights up.
 */
export const sections = [
  { id: "top", label: "Intro", nav: null },
  { id: "about", label: "About", nav: "/#about" },
  { id: "work", label: "Work", nav: "/#work" },
  { id: "skills", label: "Skills", nav: "/#skills" },
  { id: "highlights", label: "Highlights", nav: "/#highlights" },
  { id: "contact", label: "Contact", nav: "/#contact" },
] as const;

export type Section = (typeof sections)[number];

/** Which section is under the header right now. Only meaningful on the home page. */
export function useSectionSpy(enabled: boolean, onChange: (s: Section | null) => void) {
  useEffect(() => {
    if (!enabled) {
      onChange(null);
      return;
    }
    let raf = 0;
    let last = "";
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let found: Section | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) found = s;
      }
      const id = found?.id ?? "";
      if (id !== last) {
        last = id;
        onChange(found);
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
    };
  }, [enabled, onChange]);
}
