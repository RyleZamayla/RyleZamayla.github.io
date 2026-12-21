import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MAX_LEVEL } from "../content/skills.ts";
import { createGlobeAudio, type GlobeAudio } from "../lib/globeAudio.ts";
import { graphEdges, graphNodes, neighborsOf } from "../lib/skillGraph.ts";

/*
 * The skill web's hidden view. Explore every skill (or type the Konami code)
 * and the page frosts over. Wipe the glass, or press "Clear the glass", and the
 * whole skill web is behind it as one slowly turning globe of light: every
 * branch is a cluster, the lines are the real skill links, and at the core sit
 * the two hobbies, gold, because they're self-reported.
 * Drag to turn it, click a skill to send a signal along its links. Every link
 * a signal crosses stays lit and draws the next stroke of a coffee cup hidden
 * inside the globe; light them all and the skills fold onto the cup.
 * Sound is opt-in (see globeAudio.ts): each branch has its own notes.
 */
const BRANCH_COLOR: Record<string, [number, number, number]> = {
  Backend: [155, 140, 255],
  Mobile: [116, 228, 192],
  Frontend: [255, 162, 103],
  Integrations: [255, 212, 121],
  Security: [255, 143, 168],
  Tooling: [124, 200, 255],
  Hobbies: [255, 226, 150],
};
/** Where each branch starts on the scale, so clusters sound like themselves. */
const BRANCH_STEP: Record<string, number> = { Backend: 0, Mobile: 2, Integrations: 4, Security: 1, Frontend: 5, Tooling: 3, Hobbies: -5 };
const rgba = (c: [number, number, number], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

/** A seeded random, so the globe looks the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}

type V3 = [number, number, number];
const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

/** Six branch centres spread evenly over the globe. */
const CENTRES: Record<string, V3> = {
  Backend: norm([0.2, -0.9, 0.35]),
  Mobile: norm([0.95, -0.15, 0.3]),
  Integrations: norm([-0.35, -0.2, 0.92]),
  Security: norm([-0.9, 0.15, -0.35]),
  Frontend: norm([0.35, 0.85, 0.35]),
  Tooling: norm([0.1, 0.1, -0.99]),
};

interface Node {
  id: string;
  g: V3; // home on the globe
  q: V3; // place on the cup
  name: string;
  branch: string;
  level: number;
  hobby: boolean;
  p: V3;
  c: [number, number, number];
  flash: number;
  step: number; // its note
  lit: boolean; // reached by a signal you sent
  // projected each frame
  sx: number;
  sy: number;
  sz: number;
  k: number;
}
interface Pulse {
  a: number;
  b: number;
  t: number;
  hop: number;
  mine: boolean; // sent by the visitor, not the globe's own idle chatter
}
interface Ring {
  x: number;
  y: number;
  t: number;
  c: [number, number, number];
  big: boolean;
}

/*
 * The coffee cup, as 3D polylines in the globe's space (y points down).
 * Listed in drawing order: each lit link draws the next stretch, steam last.
 */
const Y0 = 0.22; // shifts the cup so it sits centred in the globe
function cupLines(): { pts: V3[]; steam: boolean }[] {
  return rawCupLines().map((l) => ({ ...l, pts: l.pts.map((v) => [v[0] * CUP_SCALE, v[1] * CUP_SCALE, v[2] * CUP_SCALE] as V3) }));
}
function rawCupLines(): { pts: V3[]; steam: boolean }[] {
  const ring = (r: number, y: number, n = 56): V3[] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return [Math.cos(a) * r, y + Y0, Math.sin(a) * r];
    });
  // the body tapers from the rim to the base with a slight belly
  const radius = (t: number) => 0.6 + (0.42 - 0.6) * t + Math.sin(t * Math.PI) * 0.03;
  const side = (a: number): V3[] =>
    Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      const r = radius(t);
      return [Math.cos(a) * r, -0.32 + t * 0.74 + Y0, Math.sin(a) * r];
    });
  const handle = (rx: number, ry: number, z: number): V3[] =>
    Array.from({ length: 25 }, (_, i) => {
      const t = -Math.PI / 2 + (i / 24) * Math.PI;
      return [0.53 + Math.cos(t) * rx, 0.04 + Math.sin(t) * ry + Y0, z];
    });
  const steam = (x: number, z: number, phase: number): V3[] =>
    Array.from({ length: 21 }, (_, i) => {
      const t = i / 20;
      const y = -0.42 - t * 0.62;
      return [x + Math.sin(t * 9 + phase) * 0.06 * (0.4 + t), y + Y0, z];
    });
  return [
    { pts: ring(0.6, -0.32), steam: false }, // rim
    { pts: ring(0.53, -0.26, 48), steam: false }, // the coffee
    ...Array.from({ length: 8 }, (_, k) => ({ pts: side((k / 8) * Math.PI * 2 + Math.PI / 8), steam: false })),
    { pts: ring(0.42, 0.42, 48), steam: false }, // base
    { pts: handle(0.3, 0.24, 0), steam: false },
    { pts: handle(0.2, 0.14, 0), steam: false },
    { pts: ring(0.98, 0.44, 64), steam: false }, // saucer rim
    { pts: ring(0.56, 0.5, 48), steam: false }, // saucer well
    { pts: steam(-0.2, 0.05, 0), steam: true },
    { pts: steam(0.02, -0.04, 2), steam: true },
    { pts: steam(0.22, 0.03, 4), steam: true },
  ];
}

interface Seg {
  a: V3;
  b: V3;
  steam: boolean;
  join: boolean; // continues the previous segment
}
const CUP_SCALE = 0.84;
const CUP: Seg[] = cupLines().flatMap((l) => l.pts.slice(1).map((b, i) => ({ a: l.pts[i]!, b, steam: l.steam, join: i > 0 })));

/** Points spaced evenly along the cup (steam excluded), for the skills to land on. */
function cupSpots(count: number): V3[] {
  const body = CUP.filter((s) => !s.steam);
  const len = body.map((s) => Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1], s.b[2] - s.a[2]));
  const total = len.reduce((x, y) => x + y, 0);
  const out: V3[] = [];
  let k = 0;
  let acc = 0;
  for (let i = 0; i < count; i++) {
    const want = ((i + 0.5) / count) * total;
    while (k < body.length - 1 && acc + len[k]! < want) acc += len[k++]!;
    const t = Math.min(1, (want - acc) / (len[k] || 1));
    const { a, b } = body[k]!;
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
  }
  return out;
}
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function buildNodes(): Node[] {
  const rand = seeded(29);
  const seen: Record<string, number> = {};
  const list = graphNodes.map((n) => {
    const hobby = n.branch === "Hobbies";
    const i = (seen[n.branch] = (seen[n.branch] ?? 0) + 1) - 1;
    let p: V3;
    if (hobby) {
      p = [i ? 0.12 : -0.12, i ? 0.16 : -0.16, i ? 0.06 : -0.06];
    } else {
      // scatter round the branch centre on the sphere's surface, a little inside it
      const c = CENTRES[n.branch]!;
      const t1 = norm([c[1] - c[2], c[2] - c[0], c[0] - c[1]]);
      const t2: V3 = [c[1] * t1[2] - c[2] * t1[1], c[2] * t1[0] - c[0] * t1[2], c[0] * t1[1] - c[1] * t1[0]];
      const a = i * 2.39996 + rand() * 0.4;
      const r = 0.2 + 0.32 * Math.sqrt((i + 0.5) / 8) + rand() * 0.06;
      const depth = 0.9 + rand() * 0.12;
      p = norm([c[0] + (t1[0] * Math.cos(a) + t2[0] * Math.sin(a)) * r, c[1] + (t1[1] * Math.cos(a) + t2[1] * Math.sin(a)) * r, c[2] + (t1[2] * Math.cos(a) + t2[2] * Math.sin(a)) * r]);
      p = [p[0] * depth, p[1] * depth, p[2] * depth];
    }
    const step = (BRANCH_STEP[n.branch] ?? 0) + (hobby ? i * 2 : (i % 4) * 2);
    return { id: n.id, g: p, q: p, name: n.name, branch: n.branch, level: n.level, hobby, p, c: BRANCH_COLOR[n.branch] ?? [255, 255, 255], flash: 0, step, lit: false, sx: 0, sy: 0, sz: 0, k: 1 } as Node;
  });
  // Places on the cup: the skills in branch order round the outline, so each branch
  // colours its own stretch; the two hobbies ride the tops of the steam.
  const work = list.filter((n) => !n.hobby);
  const spots = cupSpots(work.length);
  work.forEach((n, i) => (n.q = spots[i]!));
  const tips = cupLines().filter((l) => l.steam);
  list.filter((n) => n.hobby).forEach((n, i) => (n.q = tips[i * 2]!.pts.at(-1)!));
  return list;
}

/** Distant stars behind everything, in screen space (0..1), for parallax. */
function buildStars() {
  const rand = seeded(11);
  return Array.from({ length: 220 }, () => ({ x: rand(), y: rand(), z: 0.2 + rand() * 0.8, tw: rand() * Math.PI * 2 }));
}

/** Faint dust on and inside the globe, for depth. */
function buildDust(): V3[] {
  const rand = seeded(7);
  const out: V3[] = [];
  for (let i = 0; i < 420; i++) {
    const y = 1 - (i / 419) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    const d = i % 5 === 0 ? 0.35 + rand() * 0.5 : 1.02 + rand() * 0.05;
    out.push([Math.cos(a) * r * d, y * d, Math.sin(a) * r * d]);
  }
  return out;
}

const SOUND_KEY = "globe-sound";
const WIPE_TO_CLEAR = 0.34; // share of the glass that has to be wiped before it clears by itself

export function SkillGlobe({ onClose }: { onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const net = useRef<HTMLCanvasElement>(null);
  const frost = useRef<HTMLCanvasElement>(null);
  const clearedRef = useRef(false);
  const [cleared, setCleared] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [picked, setPicked] = useState<{ name: string; branch: string; level: number; hobby: boolean; links: number } | null>(null);
  const [signals, setSignals] = useState(0);
  const [lit, setLit] = useState(0);
  const [links, setLinks] = useState(0);
  const [done, setDone] = useState(false);
  // On by default; a visitor who mutes it stays muted on their next visit.
  const [sound, setSound] = useState(() => {
    try {
      return localStorage.getItem(SOUND_KEY) !== "off";
    } catch {
      return true;
    }
  });
  const audioRef = useRef<GlobeAudio | null>(null);
  const resetRef = useRef<() => void>(() => {});
  const total = graphNodes.length;
  const totalLinks = graphEdges.length;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const clearGlass = useCallback(() => {
    if (clearedRef.current) return;
    clearedRef.current = true;
    setCleared(true);
  }, []);

  const toggleSound = useCallback(() => setSound((on) => !on), []);

  // Start (or mute) the sound. The view opens from a click or the typed code, so the
  // browser normally lets audio start straight away; if not, the first touch wakes it.
  useEffect(() => {
    try {
      if (sound && !audioRef.current) audioRef.current = createGlobeAudio();
      audioRef.current?.setEnabled(sound);
      localStorage.setItem(SOUND_KEY, sound ? "on" : "off");
    } catch {
      /* no Web Audio or no storage: stay silent */
    }
  }, [sound]);

  // Let the sound go with the view (and forget it, so a remount starts a fresh one).
  useEffect(
    () => () => {
      audioRef.current?.dispose();
      audioRef.current = null;
    },
    [],
  );

  const requestClose = useCallback(() => {
    audioRef.current?.setEnabled(false);
    setLeaving(true);
    const live = document.documentElement.classList.contains("motion-on");
    window.setTimeout(() => onCloseRef.current(), live ? 380 : 0);
  }, []);

  // Hold the page still and keep focus in here until it's closed.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
      if (e.key === "Tab" && root.current) {
        const f = Array.from(root.current.querySelectorAll<HTMLElement>("button"));
        if (!f.length) return;
        const first = f[0]!;
        const last = f[f.length - 1]!;
        if (e.shiftKey && (document.activeElement === first || document.activeElement === root.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
      prev?.focus?.();
    };
  }, [requestClose]);

  useEffect(() => {
    const view = root.current!;
    const cv = net.current!;
    const fc = frost.current!;
    const ctx = cv.getContext("2d")!;
    const fx = fc.getContext("2d")!;
    const live = () => document.documentElement.classList.contains("motion-on");

    const nodes = buildNodes();
    const dust = buildDust();
    const stars = buildStars();
    const sfx = () => audioRef.current;
    const index = new Map(nodes.map((n, i) => [n.id, i]));
    const edges = graphEdges.map(([a, b]) => [index.get(a)!, index.get(b)!] as const);
    const nbrs = nodes.map((n) => neighborsOf(n.id).map((id) => index.get(id)!).filter((i) => i !== undefined));
    const pulses: Pulse[] = [];
    const rings: Ring[] = [];
    let litCount = 0;
    let finished = false;
    // links a signal of yours has crossed stay lit: that's the goal
    const edgeOf = new Map<string, number>();
    edges.forEach(([a, b], k) => {
      edgeOf.set(`${a}-${b}`, k);
      edgeOf.set(`${b}-${a}`, k);
    });
    const edgeLit = new Uint8Array(edges.length);
    let drawn = 0; // how much of the cup is drawn, in links (eases towards linkCount)
    const edgeGlow = new Float32Array(edges.length); // a brief flare when it first lights
    let linkCount = 0;
    const lightEdge = (a: number, b: number) => {
      const k = edgeOf.get(`${a}-${b}`);
      if (k === undefined || edgeLit[k]) return;
      edgeLit[k] = 1;
      edgeGlow[k] = 1;
      linkCount++;
      setLinks(linkCount);
      if (linkCount === edges.length && !finished) finale();
    };

    /* ---------- sizing ---------- */
    let W = 0;
    let H = 0;
    let dpr = 1;
    // The wipe mask, and a coarse grid that counts how much of the glass is clear.
    const mask = document.createElement("canvas");
    const mx = mask.getContext("2d")!;
    const small = document.createElement("canvas");
    const sx = small.getContext("2d")!;
    const GX = 24;
    const GY = 14;
    const grid = new Uint8Array(GX * GY);
    let wiped = 0;
    let grain: CanvasPattern | null = null;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = view.clientWidth;
      H = view.clientHeight;
      for (const c of [cv, fc]) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
      }
      const old = mask.width ? mx.getImageData(0, 0, mask.width, mask.height) : null;
      mask.width = cv.width;
      mask.height = cv.height;
      if (old) mx.putImageData(old, 0, 0);
      small.width = Math.max(1, Math.round(W / 9));
      small.height = Math.max(1, Math.round(H / 9));
      // a fine frosted grain, drawn once
      const g = document.createElement("canvas");
      g.width = g.height = 128;
      const gx = g.getContext("2d")!;
      const r = seeded(3);
      for (let i = 0; i < 1400; i++) {
        gx.fillStyle = `rgba(235,240,255,${0.03 + r() * 0.07})`;
        gx.fillRect(r() * 128, r() * 128, 1 + r() * 1.5, 1 + r() * 1.5);
      }
      grain = fx.createPattern(g, "repeat");
    };
    resize();
    window.addEventListener("resize", resize);

    /* ---------- the camera ---------- */
    let yaw = 0.6;
    let pitch = -0.25;
    let vy = 0;
    let vp = 0;
    let zoom = 1;
    // a gentle lean towards the pointer, on top of the drag
    let tiltX = 0;
    let tiltY = 0;
    let aimX = 0;
    let aimY = 0;
    const project = (p: V3) => {
      const cy = Math.cos(yaw + tiltX);
      const syw = Math.sin(yaw + tiltX);
      const cp = Math.cos(pitch + tiltY);
      const sp = Math.sin(pitch + tiltY);
      const x1 = p[0] * cy + p[2] * syw;
      const z1 = -p[0] * syw + p[2] * cy;
      const y1 = p[1] * cp - z1 * sp;
      const z2 = p[1] * sp + z1 * cp;
      const D = 3.4;
      const R = Math.min(W, H) * 0.34 * zoom;
      const k = D / (D - z2);
      return { x: W / 2 + x1 * R * k, y: H * 0.53 + y1 * R * k, z: z2, k };
    };
    // A line between two points, bowed outwards so links hug the globe.
    let morph = 0; // 0 = globe, 1 = the skills sit on the cup
    let morphTo = 0;
    const arc = (a: V3, b: V3, t: number): V3 => {
      const m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      const ml = Math.hypot(m[0], m[1], m[2]);
      const full = ml > 0.2 ? Math.min(1.05, Math.max(ml, (Math.hypot(a[0], a[1], a[2]) + Math.hypot(b[0], b[1], b[2])) / 2)) / ml : 1;
      const bow = 1 + (full - 1) * (1 - morph); // on the cup, links run straight
      const c: V3 = [m[0] * bow, m[1] * bow, m[2] * bow];
      const u = 1 - t;
      return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1], u * u * a[2] + 2 * u * t * c[2] + t * t * b[2]];
    };

    /* ---------- interaction ---------- */
    let hover = -1;
    let selected = -1;
    let drag: { x: number; y: number; moved: number } | null = null;
    let last: { x: number; y: number } | null = null;

    let wipeSpeed = 0;
    const wipeAt = (x: number, y: number) => {
      const r = Math.max(46, Math.min(W, H) * 0.075);
      if (last) wipeSpeed = Math.min(1, wipeSpeed * 0.5 + Math.hypot(x - last.x, y - last.y) / 60);
      const steps = last ? Math.max(1, Math.ceil(Math.hypot(x - last.x, y - last.y) / (r * 0.35))) : 1;
      for (let s = 1; s <= steps; s++) {
        const px = last ? last.x + ((x - last.x) * s) / steps : x;
        const py = last ? last.y + ((y - last.y) * s) / steps : y;
        const g = mx.createRadialGradient(px * dpr, py * dpr, 0, px * dpr, py * dpr, r * dpr);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(0.6, "rgba(0,0,0,0.85)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        mx.fillStyle = g;
        mx.beginPath();
        mx.arc(px * dpr, py * dpr, r * dpr, 0, Math.PI * 2);
        mx.fill();
        // tick off the grid cells the brush covers
        for (let gy = 0; gy < GY; gy++)
          for (let gx = 0; gx < GX; gx++) {
            const cx = ((gx + 0.5) / GX) * W;
            const cy = ((gy + 0.5) / GY) * H;
            if (!grid[gy * GX + gx] && Math.hypot(cx - px, cy - py) < r * 0.8) {
              grid[gy * GX + gx] = 1;
              wiped++;
            }
          }
      }
      last = { x, y };
      if (wiped / grid.length > WIPE_TO_CLEAR) clearGlass();
    };

    const nearest = (x: number, y: number) => {
      let best = -1;
      let bd = 22;
      nodes.forEach((n, i) => {
        const d = Math.hypot(n.sx - x, n.sy - y);
        if (d < bd && n.sz > -0.6) {
          bd = d;
          best = i;
        }
      });
      return best;
    };

    const pan = (n: Node) => (W ? (n.sx / W) * 2 - 1 : 0);
    const light = (i: number) => {
      const n = nodes[i]!;
      if (n.lit) return;
      n.lit = true;
      litCount++;
      setLit(litCount);
    };
    const finale = () => {
      finished = true;
      setDone(true);
      nodes.forEach((n, i) => {
        n.flash = 1;
        for (const j of nbrs[i]!) if (pulses.length < 160) pulses.push({ a: i, b: j, t: -Math.random() * 0.6, hop: 9, mine: false });
      });
      rings.push({ x: W / 2, y: H * 0.53, t: 0, c: [255, 226, 150], big: true });
      morphTo = 1;
      sfx()?.finale();
    };
    const fire = (i: number) => {
      const n = nodes[i]!;
      n.flash = 1;
      light(i);
      for (const j of nbrs[i]!) pulses.push({ a: i, b: j, t: 0, hop: 0, mine: true });
      rings.push({ x: n.sx, y: n.sy, t: 0, c: n.c, big: false });
      sfx()?.bell(n.step, pan(n));
      navigator.vibrate?.(8);
      setSignals((c) => c + 1);
    };
    const pick = (i: number) => {
      selected = i;
      const n = nodes[i]!;
      setPicked({ name: n.name, branch: n.branch, level: n.level, hobby: n.hobby, links: nbrs[i]!.length });
      fire(i);
    };
    resetRef.current = () => {
      for (const n of nodes) n.lit = false;
      edgeLit.fill(0);
      linkCount = 0;
      drawn = 0;
      morphTo = 0;
      setLinks(0);
      litCount = 0;
      finished = false;
      setLit(0);
      setDone(false);
      setSignals(0);
    };

    const local = (e: PointerEvent) => {
      const r = view.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button, .vault__panel")) return;
      sfx()?.wake();
      const p = local(e);
      drag = { ...p, moved: 0 };
      last = null;
      if (!clearedRef.current) wipeAt(p.x, p.y);
      view.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const p = local(e);
      aimX = (p.x / W - 0.5) * 0.22;
      aimY = (p.y / H - 0.5) * 0.14;
      if (!clearedRef.current) {
        // Mouse wipes just by moving across the glass; touch and pen wipe while pressed.
        if (e.pointerType === "mouse" || drag) wipeAt(p.x, p.y);
        return;
      }
      if (drag) {
        const dx = p.x - drag.x;
        const dy = p.y - drag.y;
        drag.moved += Math.abs(dx) + Math.abs(dy);
        yaw += dx * 0.006;
        pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.006));
        vy = dx * 0.0006;
        vp = dy * 0.0006;
        drag.x = p.x;
        drag.y = p.y;
      } else {
        const h = nearest(p.x, p.y);
        if (h >= 0 && h !== hover) sfx()?.tick(pan(nodes[h]!));
        hover = h;
        view.style.cursor = hover >= 0 ? "pointer" : "grab";
      }
    };
    const up = (e: PointerEvent) => {
      const p = local(e);
      if (clearedRef.current && drag && drag.moved < 6) {
        const i = nearest(p.x, p.y);
        if (i >= 0) pick(i);
      }
      drag = null;
      last = null;
    };
    const leave = () => {
      last = null;
      hover = -1;
      aimX = aimY = 0;
    };
    const wheel = (e: WheelEvent) => {
      if (!clearedRef.current) return;
      zoom = Math.min(1.6, Math.max(0.7, zoom * Math.exp(-e.deltaY * 0.001)));
    };
    const keys = (e: KeyboardEvent) => {
      sfx()?.wake();
      if (e.target !== view) return;
      if (!clearedRef.current && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        clearGlass();
        return;
      }
      // Space or Enter sends a signal from a skill that isn't lit yet: the whole game, without a pointer.
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const dark = nodes.map((_, i) => (nbrs[i]!.some((j) => !edgeLit[edgeOf.get(`${i}-${j}`)!]) ? i : -1)).filter((i) => i >= 0);
        const pool = dark.length ? dark : nodes.map((_, i) => i);
        pick(pool[Math.floor(Math.random() * pool.length)]!);
        return;
      }
      const turn = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
      if (turn) {
        e.preventDefault();
        yaw += turn[0]!;
        pitch = Math.max(-1.2, Math.min(1.2, pitch + turn[1]!));
      }
    };
    view.addEventListener("pointerdown", down);
    view.addEventListener("pointermove", move);
    view.addEventListener("pointerup", up);
    view.addEventListener("pointercancel", up);
    view.addEventListener("pointerleave", leave);
    view.addEventListener("wheel", wheel, { passive: true });
    view.addEventListener("keydown", keys);

    /* ---------- drawing ---------- */
    let raf = 0;
    let frostAlpha = 1;
    let t0 = performance.now();
    let revealed = false;
    let ignite: number[] = [];
    let idle = 1800;
    let prevYaw = yaw;
    const draw = (now: number) => {
      const dt = Math.min(50, now - t0) / 16.7;
      t0 = now;
      const moving = live();
      const audio = sfx();

      // the moment the glass gives way: a ring from the core and a wave of light outwards
      if (clearedRef.current && !revealed) {
        revealed = true;
        audio?.wipe(0);
        audio?.clear();
        ignite = nodes.map((n) => now + Math.hypot(n.p[0], n.p[1], n.p[2]) * (moving ? 900 : 0));
        if (moving) rings.push({ x: W / 2, y: H * 0.53, t: 0, c: [190, 200, 255], big: true });
      }
      if (!clearedRef.current) {
        wipeSpeed *= 0.86;
        audio?.wipe(wipeSpeed);
      }

      // the globe keeps talking to itself: a quiet signal every couple of seconds
      if (revealed && moving && !drag) {
        idle -= dt * 16.7;
        if (idle <= 0) {
          idle = 1400 + Math.random() * 1600;
          const i = Math.floor(Math.random() * nodes.length);
          nodes[i]!.flash = Math.max(nodes[i]!.flash, 0.5);
          for (const j of nbrs[i]!) pulses.push({ a: i, b: j, t: 0, hop: 1, mine: false });
        }
      }

      // fold the skills onto the cup (or back onto the globe)
      // a steady 2.4 s fold, eased below
      const fstep = (dt * 16.7) / 2400;
      morph = moving ? (morphTo > morph ? Math.min(morphTo, morph + fstep) : Math.max(morphTo, morph - fstep)) : morphTo;
      const fold = morph * morph * (3 - 2 * morph);
      for (const n of nodes) n.p = lerp3(n.g, n.q, fold);
      // the pen catches up quickly when several links light at once
      drawn = moving ? Math.min(linkCount, drawn + Math.max(0.05, (linkCount - drawn) * 0.06) * dt) : linkCount;
      if (drawn > linkCount) drawn = linkCount;
      if (morphTo === 1 && !drag) pitch += (-0.42 - pitch) * 0.02 * dt; // tip it so you look into the cup

      tiltX += (aimX - tiltX) * 0.04 * dt;
      tiltY += (aimY - tiltY) * 0.04 * dt;
      if (!drag) {
        yaw += (moving ? 0.0016 : 0) * dt + vy;
        pitch = Math.max(-1.2, Math.min(1.2, pitch + vp));
        vy *= 0.94;
        vp *= 0.94;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // a soft glow behind the globe
      const R = Math.min(W, H) * 0.34 * zoom;
      const halo = ctx.createRadialGradient(W / 2, H * 0.53, R * 0.1, W / 2, H * 0.53, R * 1.5);
      halo.addColorStop(0, "rgba(120,110,255,0.16)");
      halo.addColorStop(0.5, "rgba(60,160,190,0.06)");
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);

      // far stars drift against the turn, slower the further away they are
      for (const st of stars) {
        const x = ((((st.x - (yaw + tiltX) * 0.03 * st.z) % 1) + 1) % 1) * W;
        const y = ((((st.y - (pitch + tiltY) * 0.03 * st.z) % 1) + 1) % 1) * H;
        const tw = moving ? 0.6 + 0.4 * Math.sin(now * 0.0012 + st.tw) : 1;
        ctx.fillStyle = `rgba(210,220,255,${0.05 + st.z * 0.22 * tw})`;
        ctx.fillRect(x, y, st.z * 1.4, st.z * 1.4);
      }

      for (const d of dust) {
        const p = project(d);
        const a = (0.08 + Math.max(0, p.z + 1) * 0.12) * (1 - morph * 0.8);
        ctx.fillStyle = `rgba(200,210,255,${a})`;
        ctx.fillRect(p.x, p.y, 1.2 * p.k, 1.2 * p.k);
      }

      nodes.forEach((n, i) => {
        const p = project(n.p);
        n.sx = p.x;
        n.sy = p.y;
        n.sz = p.z;
        n.k = p.k;
        n.flash = Math.max(0, n.flash - 0.02 * dt);
        if (ignite[i] && now >= ignite[i]!) {
          ignite[i] = 0;
          n.flash = 1;
        }
      });

      // how fast it's turning, for the air in the sound
      const spin = Math.abs(yaw - prevYaw) / Math.max(dt, 0.1);
      prevYaw = yaw;
      audio?.motion(drag ? spin * 25 : spin * 10);

      const active = selected >= 0 ? selected : hover;
      const lit = new Set(active >= 0 ? [active, ...nbrs[active]!] : []);

      // links (they step back once the cup is complete, so its outline reads)
      ctx.lineCap = "round";
      ctx.globalAlpha = 1 - morph * 0.8;
      for (let ei = 0; ei < edges.length; ei++) {
        const [a, b] = edges[ei]!;
        const A = nodes[a]!;
        const B = nodes[b]!;
        const on = active >= 0 && (a === active || b === active);
        const depth = ((A.sz + B.sz) / 2 + 1) / 2;
        ctx.beginPath();
        for (let s = 0; s <= 14; s++) {
          const q = project(arc(A.p, B.p, s / 14));
          if (s) ctx.lineTo(q.x, q.y);
          else ctx.moveTo(q.x, q.y);
        }
        const mix: [number, number, number] = [(A.c[0] + B.c[0]) / 2, (A.c[1] + B.c[1]) / 2, (A.c[2] + B.c[2]) / 2];
        const k = ei;
        const done = edgeLit[k];
        edgeGlow[k] = Math.max(0, edgeGlow[k]! - 0.015 * dt);
        if (done) {
          // a lit link: solid colour, with a soft glow that flares when it first lights
          ctx.strokeStyle = rgba(mix, 0.12 + edgeGlow[k]! * 0.4);
          ctx.lineWidth = 5 + edgeGlow[k]! * 5;
          ctx.stroke();
          ctx.strokeStyle = rgba(mix, (on ? 0.95 : 0.55 + depth * 0.35) + edgeGlow[k]! * 0.3);
          ctx.lineWidth = on ? 2 : 1.5;
          ctx.stroke();
        } else {
          // still dark: thin and faint, so what's left to do stands apart
          ctx.strokeStyle = on ? rgba(mix, 0.5) : `rgba(200,210,240,${(active >= 0 ? 0.04 : 0.06) + depth * (active >= 0 ? 0.05 : 0.1)})`;
          ctx.lineWidth = on ? 1.2 : 0.7;
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;

      // the cup, drawn stroke by stroke as links light
      const cupShow = (drawn / edges.length) * CUP.length;
      if (cupShow > 0) {
        const wob = moving ? now * 0.002 : 0;
        const at = (v: V3, steam: boolean): V3 => (steam ? [v[0] + Math.sin(wob + v[1] * 6) * 0.025, v[1], v[2]] : v);
        for (const pass of [0, 1]) {
          ctx.beginPath();
          for (let i = 0; i < CUP.length && i < cupShow; i++) {
            const sg = CUP[i]!;
            const part = Math.min(1, cupShow - i);
            const A = project(at(sg.a, sg.steam));
            const B = project(at(lerp3(sg.a, sg.b, part), sg.steam));
            if (!sg.join || i === 0) ctx.moveTo(A.x, A.y);
            ctx.lineTo(B.x, B.y);
          }
          const strength = 0.55 + fold * 0.45;
          ctx.strokeStyle = pass ? `rgba(255,236,200,${0.75 * strength})` : `rgba(255,214,150,${0.14 * strength})`;
          ctx.lineWidth = pass ? 1.4 + fold * 0.6 : 7 + fold * 4;
          ctx.stroke();
        }
        // the pen: a bright point where the drawing currently ends
        if (drawn < linkCount || (drawn > 0 && drawn < edges.length && drawn === linkCount)) {
          const i = Math.min(CUP.length - 1, Math.floor(cupShow));
          const sg = CUP[i]!;
          const tip = project(lerp3(sg.a, sg.b, Math.min(1, cupShow - i)));
          const g = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 14);
          g.addColorStop(0, "rgba(255,240,210,0.9)");
          g.addColorStop(1, "rgba(255,214,150,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // signals travelling along the links, setting off the next skill when they land
      for (let i = pulses.length - 1; i >= 0; i--) {
        const s = pulses[i]!;
        s.t += (moving ? 0.022 : 0.08) * dt;
        if (s.t < 0) continue;
        if (s.t >= 1) {
          pulses.splice(i, 1);
          const to = nodes[s.b]!;
          if (s.hop > 2) continue; // the finale's sparks just fade out
          to.flash = Math.max(to.flash, s.mine ? 0.85 - s.hop * 0.2 : 0.35);
          if (s.mine) {
            light(s.b);
            lightEdge(s.a, s.b);
            audio?.pluck(to.step, pan(to), 1 - s.hop * 0.3);
          }
          // your signal lights the clicked skill's own links, then ripples on one more step
          // as a faint echo that lights nothing; the globe's own chatter goes two steps
          if (s.mine && s.hop === 0 && pulses.length < 90) for (const j of nbrs[s.b]!) if (j !== s.a) pulses.push({ a: s.b, b: j, t: 0, hop: 1, mine: false });
          if (!s.mine && s.hop < 2 && pulses.length < 90) for (const j of nbrs[s.b]!) if (j !== s.a) pulses.push({ a: s.b, b: j, t: 0, hop: s.hop + 1, mine: s.mine });
          continue;
        }
        const A = nodes[s.a]!;
        const B = nodes[s.b]!;
        const strength = s.mine ? 1 : s.hop > 2 ? 0.8 : 0.4;
        for (let k = 0; k < 6; k++) {
          const tt = s.t - k * 0.025;
          if (tt < 0) break;
          const q = project(arc(A.p, B.p, tt));
          ctx.fillStyle = rgba(B.c, (1 - k / 6) * 0.9 * strength);
          ctx.beginPath();
          ctx.arc(q.x, q.y, (2.6 - k * 0.3) * q.k * (0.6 + strength * 0.4), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // skills, back to front
      const order = nodes.map((_, i) => i).sort((a, b) => nodes[a]!.sz - nodes[b]!.sz);
      ctx.textBaseline = "middle";
      for (const i of order) {
        const n = nodes[i]!;
        const depth = (n.sz + 1) / 2;
        const dim = active >= 0 && !lit.has(i) ? 0.35 : 1;
        const beat = n.hobby && moving ? 0.12 * Math.max(0, Math.sin(now * 0.0035)) ** 8 : 0;
        const base = n.hobby ? 7 : 2.6 + (n.level / MAX_LEVEL) * 4.2;
        const r = base * n.k * (1 + n.flash * 0.6 + beat + (n.lit ? 0.12 : 0));
        const g = ctx.createRadialGradient(n.sx, n.sy, 0, n.sx, n.sy, r * 4.2);
        g.addColorStop(0, rgba(n.c, (0.55 + n.flash * 0.45) * dim * (0.45 + depth * 0.55)));
        g.addColorStop(1, rgba(n.c, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r * 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${(0.65 + depth * 0.35) * dim})`;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r * 0.55, 0, Math.PI * 2);
        ctx.fill();
        // a lit skill keeps a thin ring in its colour
        if (n.lit) {
          ctx.strokeStyle = rgba(n.c, 0.7 * dim * (0.5 + depth * 0.5));
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.sx, n.sy, r * 1.35, 0, Math.PI * 2);
          ctx.stroke();
        }

        // on a phone there's only room for the skill in focus (or the two hobbies when nothing is)
        const narrow = W < 600;
        const show = narrow
          ? i === active || (active < 0 && n.hobby)
          : i === active || (active >= 0 && lit.has(i)) || n.hobby || (active < 0 && n.level >= 4 && n.sz > 0.2);
        if (show) {
          const strong = i === active || n.hobby;
          ctx.font = `${strong ? 600 : 500} ${strong ? 13 : 11.5}px Inter Variable, Inter, system-ui, sans-serif`;
          ctx.fillStyle = n.hobby ? `rgba(255,230,170,${0.6 + depth * 0.4})` : `rgba(236,240,250,${(strong ? 0.95 : 0.5 + depth * 0.35) * (active >= 0 && !lit.has(i) ? 0.3 : 1)})`;
          // flip the label to the left when it would run off the right edge
          const tw = ctx.measureText(n.name).width;
          let lx = n.sx + r + 8;
          if (lx + tw > W - 8) lx = n.sx - r - 8 - tw >= 8 ? n.sx - r - 8 - tw : Math.max(8, W - 8 - tw);
          ctx.fillText(n.name, lx, n.sy + (lx < n.sx && lx + tw > n.sx ? r + 12 : 0));
        }
      }

      // shockwaves from clicks, the reveal and the finale
      for (let i = rings.length - 1; i >= 0; i--) {
        const g = rings[i]!;
        g.t += (moving ? (g.big ? 0.012 : 0.03) : 1) * dt;
        if (g.t >= 1) {
          rings.splice(i, 1);
          continue;
        }
        const e = 1 - (1 - g.t) ** 3;
        ctx.strokeStyle = rgba(g.c, (1 - g.t) * (g.big ? 0.45 : 0.6));
        ctx.lineWidth = (g.big ? 2.5 : 1.5) * (1 - g.t) + 0.5;
        ctx.beginPath();
        ctx.arc(g.x, g.y, e * (g.big ? Math.max(W, H) * 0.7 : 70), 0, Math.PI * 2);
        ctx.stroke();
      }

      // the frosted glass over it all: a blurred copy of the scene, a milky haze and grain, with the wiped parts cut away
      if (frostAlpha > 0) {
        if (clearedRef.current) frostAlpha = moving ? Math.max(0, frostAlpha - 0.035 * dt) : 0;
        fx.setTransform(1, 0, 0, 1, 0, 0);
        fx.globalCompositeOperation = "source-over";
        fx.clearRect(0, 0, fc.width, fc.height);
        if (frostAlpha > 0) {
          fx.globalAlpha = frostAlpha;
          // an opaque base, so nothing sharp shows through where the scene is empty
          fx.fillStyle = "#0d0f20";
          fx.fillRect(0, 0, fc.width, fc.height);
          sx.clearRect(0, 0, small.width, small.height);
          sx.drawImage(cv, 0, 0, small.width, small.height);
          fx.imageSmoothingEnabled = true;
          fx.imageSmoothingQuality = "high";
          fx.drawImage(small, 0, 0, fc.width, fc.height);
          fx.fillStyle = "rgba(190,200,235,0.13)";
          fx.fillRect(0, 0, fc.width, fc.height);
          if (grain) {
            fx.fillStyle = grain;
            fx.fillRect(0, 0, fc.width, fc.height);
          }
          fx.globalAlpha = 1;
          fx.globalCompositeOperation = "destination-out";
          fx.drawImage(mask, 0, 0);
          fx.globalCompositeOperation = "source-over";
        }
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      view.removeEventListener("pointerdown", down);
      view.removeEventListener("pointermove", move);
      view.removeEventListener("pointerup", up);
      view.removeEventListener("pointercancel", up);
      view.removeEventListener("pointerleave", leave);
      view.removeEventListener("wheel", wheel);
      view.removeEventListener("keydown", keys);
    };
  }, [clearGlass]);

  // Rendered straight into <body>: a glass ancestor (backdrop-filter) would otherwise trap position: fixed inside it.
  return createPortal(
    <div
      ref={root}
      className={`vault${cleared ? " is-clear" : ""}${done ? " is-done" : ""}${picked ? " has-pick" : ""}${leaving ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vault-title"
      aria-describedby="vault-desc"
      tabIndex={-1}
    >
      <canvas ref={net} className="vault__net" aria-hidden="true" />
      <canvas ref={frost} className="vault__frost" aria-hidden="true" />

      <div className="vault__panel vault__intro glass">
        <p className="eyebrow">Hidden view unlocked</p>
        <h2 id="vault-title">Everything, connected</h2>
        <p id="vault-desc">
          Every skill from the web as one system. At its core are two gold points, my hobbies: motorcycle engine builds and PC
          setups. They&rsquo;re self-reported, so there&rsquo;s no case study behind them.
        </p>
      </div>

      <div className="vault__top">
        <button type="button" className="vault__sound btn btn--quiet btn--sm" aria-pressed={sound} onClick={toggleSound}>
          <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8v4h3l4 3.5v-11L6 8z" />
            {sound ? (
              <path className="vault__waves" d="M13 7.5a3.5 3.5 0 0 1 0 5M15.5 5a7 7 0 0 1 0 10" />
            ) : (
              <path d="m13.5 8 4 4m0-4-4 4" />
            )}
          </svg>
          {sound ? "Sound on" : "Sound off"}
        </button>
        <button type="button" className="btn btn--quiet btn--sm" onClick={requestClose}>
          Close <span aria-hidden="true">×</span>
        </button>
      </div>

      {!cleared ? (
        <div className="vault__wipe">
          <p>Wipe the glass to look inside</p>
          <span className="vault__wipe-actions">
            <button type="button" className="btn btn--quiet btn--sm" onClick={clearGlass}>
              Clear the glass
            </button>
          </span>
          <small>{sound ? "Sound is on · best with headphones" : "Sound is off"}</small>
        </div>
      ) : (
        <>
          <div className="vault__progress" role="status" aria-live="polite">
            <span className="vault__progress-label">
              <span className="vault__progress-word">{done ? "Fully connected" : "Links lit"}</span>
              <b>
                {links} / {totalLinks}
              </b>
            </span>
            <span className="vault__bar" aria-hidden="true">
              <span style={{ transform: `scaleX(${links / totalLinks})` }} />
            </span>
            <span className="vault__progress-sub">
              {lit} of {total} skills
            </span>
          </div>
          <p className="vault__hint">
            {done ? "Drag to turn · keep clicking, it still answers" : "Click a skill (or press Space) · every link you light draws part of something"}
          </p>
        </>
      )}

      {done && (
        <div className="vault__panel vault__done glass" aria-live="polite">
          <p className="eyebrow">Every link lit</p>
          <p className="vault__done-title">Fully connected. Coffee&rsquo;s ready.</p>
          <p className="vault__done-copy">
            {totalLinks} links across {total} skills, lit by {signals} {signals === 1 ? "signal" : "signals"}. Every one drew a line
            of the cup.
          </p>
          <button type="button" className="btn btn--sm" onClick={() => resetRef.current()}>
            Light it again
          </button>
        </div>
      )}

      {picked && (
        <div className="vault__panel vault__info glass" aria-live="polite" data-branch={picked.branch}>
          <p className="vault__info-name">{picked.name}</p>
          <p className="vault__info-meta">
            {picked.hobby ? "Self-reported hobby" : `Level ${picked.level} of ${MAX_LEVEL}`} · {picked.branch} · {picked.links}{" "}
            {picked.links === 1 ? "link" : "links"}
          </p>
          <p className="vault__info-count">
            {signals} {signals === 1 ? "signal" : "signals"} sent
          </p>
        </div>
      )}
    </div>,
    document.body,
  );
}
