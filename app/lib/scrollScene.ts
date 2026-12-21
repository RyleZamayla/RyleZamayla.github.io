import { useEffect } from "react";
import { motionIsOn } from "./motion.ts";
import { sections } from "./sections.ts";

/*
 * The home page's scroll choreography, in one place. A single scroll listener
 * writes a few numbers as CSS variables, and the stylesheet decides what moves:
 *
 *   html        --sy        how far the page has scrolled, in px
 *               data-section the section under the reading line (tints the background)
 *   [data-scroll]
 *               --in        0 as it comes up from the bottom of the screen, 1 once it's well in
 *               --p         0 when its top enters the screen, 1 when its bottom leaves it
 *               --out       0 at rest, 1 once it has scrolled completely off the top
 *   [data-tilt] --rx --ry   a lean towards the pointer, and --gx --gy for the glare
 *
 * Every rule that uses these lives under html.motion-on, so with motion off (or
 * no JavaScript) the page is simply static and complete.
 */
const clamp = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

export function useScrollScene() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      root.style.setProperty("--sy", String(Math.round(window.scrollY)));
      if (!motionIsOn()) return;
      for (const el of document.querySelectorAll<HTMLElement>("[data-scroll]")) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue; // far away: leave it be
        el.style.setProperty("--in", clamp((vh - r.top) / (vh * 0.6)).toFixed(3));
        el.style.setProperty("--p", clamp((vh - r.top) / (vh + r.height)).toFixed(3));
        el.style.setProperty("--out", clamp(-r.top / Math.max(1, r.height)).toFixed(3));
      }
      let active: string = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < vh * 0.45) active = s.id;
      }
      if (root.dataset.section !== active) root.dataset.section = active;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Cards lean towards the pointer, with a soft glare where it is.
    const tilt = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !motionIsOn()) return;
      const el = (e.target as Element).closest<HTMLElement>("[data-tilt]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    };
    const untilt = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (!el || el.contains(e.relatedTarget as Node | null)) return; // still inside it
      for (const v of ["--rx", "--ry"]) el.style.removeProperty(v);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    document.addEventListener("pointermove", tilt, { passive: true });
    document.addEventListener("pointerout", untilt, true);
    // the motion toggle flips html.motion-on: re-run so nothing is left half-moved
    const watch = new MutationObserver(queue);
    watch.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      document.removeEventListener("pointermove", tilt);
      document.removeEventListener("pointerout", untilt, true);
      watch.disconnect();
      cancelAnimationFrame(frame);
      delete root.dataset.section;
    };
  }, []);
}
