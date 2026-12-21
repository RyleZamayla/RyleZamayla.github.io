/*
 * The sound of the connected view, synthesised in the browser with the Web
 * Audio API: no audio files to download. Everything runs through one soft
 * reverb so the pieces sit in the same space.
 *
 *   pad     a slow, quiet chord that breathes underneath everything
 *   air     filtered noise that rises with how fast the globe is turning
 *   glass   a squeak while you wipe the frost, and a shimmer when it clears
 *   bell    a tuned chime for each skill you click, panned to where it is
 *   pluck   a tiny high note when a signal lands on the next skill
 *   tick    a near-silent click when the pointer finds a skill
 *
 * Notes come from one pentatonic scale, so any combination sounds consonant.
 * Nothing plays until the visitor turns sound on, which is also the user
 * gesture browsers need before audio may start.
 */

const PENTA = [0, 2, 4, 7, 9];
const ROOT = 196; // G3

/** A note of the scale: step 0 is the root, step 5 is an octave up. */
export const noteFreq = (step: number) => ROOT * 2 ** ((Math.floor(step / 5) * 12 + PENTA[((step % 5) + 5) % 5]!) / 12);

function impulse(ctx: BaseAudioContext, seconds: number, decay: number) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** decay;
  }
  return buf;
}

function noiseBuffer(ctx: BaseAudioContext) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b = 0;
  for (let i = 0; i < d.length; i++) {
    // gently pinked, so it sounds like air rather than hiss
    b = 0.97 * b + 0.03 * (Math.random() * 2 - 1);
    d[i] = b * 6;
  }
  return buf;
}

export type GlobeAudio = ReturnType<typeof createGlobeAudio>;

export function createGlobeAudio() {
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new Ctor();
  const now = () => ctx.currentTime;

  const master = ctx.createGain();
  master.gain.value = 0;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.ratio.value = 6;
  master.connect(limiter).connect(ctx.destination);

  // every voice goes into `bus`; the bus feeds a dry path and a reverb
  const bus = ctx.createGain();
  const verb = ctx.createConvolver();
  verb.buffer = impulse(ctx, 3.4, 2.6);
  const wet = ctx.createGain();
  wet.gain.value = 0.6;
  bus.connect(master);
  bus.connect(verb).connect(wet).connect(master);

  const noise = noiseBuffer(ctx);
  const loop = (filter: BiquadFilterNode, gain: GainNode) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    src.connect(filter).connect(gain).connect(bus);
    src.start();
    return src;
  };

  /* ---------- the pad ---------- */
  const padOut = ctx.createGain();
  padOut.gain.value = 0;
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 520;
  padFilter.Q.value = 0.6;
  padFilter.connect(padOut).connect(bus);
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.05;
  const lfoDepth = ctx.createGain();
  lfoDepth.gain.value = 220;
  lfo.connect(lfoDepth).connect(padFilter.frequency);
  lfo.start();
  const padOscs: OscillatorNode[] = [];
  for (const [step, gain] of [
    [-5, 0.5],
    [-3, 0.32],
    [0, 0.3],
    [2, 0.22],
    [6, 0.12],
  ] as const) {
    for (const detune of [-7, 7]) {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = noteFreq(step);
      o.detune.value = detune;
      const g = ctx.createGain();
      g.gain.value = gain * 0.05;
      o.connect(g).connect(padFilter);
      o.start();
      padOscs.push(o);
    }
  }

  /* ---------- air, and the glass squeak ---------- */
  const airFilter = ctx.createBiquadFilter();
  airFilter.type = "bandpass";
  airFilter.frequency.value = 600;
  airFilter.Q.value = 0.7;
  const airGain = ctx.createGain();
  airGain.gain.value = 0.012;
  const air = loop(airFilter, airGain);

  const squeakFilter = ctx.createBiquadFilter();
  squeakFilter.type = "bandpass";
  squeakFilter.frequency.value = 1800;
  squeakFilter.Q.value = 9;
  const squeakGain = ctx.createGain();
  squeakGain.gain.value = 0;
  const squeak = loop(squeakFilter, squeakGain);

  /* ---------- one-shot voices ---------- */
  const voice = (freq: number, type: OscillatorType, peak: number, decay: number, pan = 0, when = 0) => {
    const t = now() + when;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    const p = ctx.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    o.connect(g).connect(p).connect(bus);
    o.start(t);
    o.stop(t + decay + 0.05);
  };

  let lastPluck = 0;
  let lastTick = 0;
  let enabled = false;

  return {
    get enabled() {
      return enabled;
    },
    setEnabled(on: boolean) {
      enabled = on;
      if (on) void ctx.resume();
      const t = now();
      master.gain.cancelScheduledValues(t);
      master.gain.setTargetAtTime(on ? 0.9 : 0, t, on ? 0.25 : 0.08);
      padOut.gain.setTargetAtTime(on ? 1 : 0, t, on ? 1.6 : 0.1);
    },
    /** Wake the context on a gesture, if the visitor turned sound on before a reload. */
    wake() {
      if (enabled && ctx.state === "suspended") void ctx.resume();
    },
    /** A chime for a clicked skill. */
    bell(step: number, pan: number, strength = 1) {
      if (!enabled) return;
      const f = noteFreq(step);
      voice(f, "sine", 0.22 * strength, 2.6, pan);
      voice(f * 2.756, "sine", 0.06 * strength, 1.2, pan);
      voice(f * 5.404, "sine", 0.025 * strength, 0.6, pan);
      voice(f / 2, "triangle", 0.05 * strength, 1.8, pan);
    },
    /** A signal arriving: rate-limited so a cascade sparkles rather than clatters. */
    pluck(step: number, pan: number, strength = 1) {
      if (!enabled || now() - lastPluck < 0.045) return;
      lastPluck = now();
      voice(noteFreq(step + 5), "sine", 0.06 * strength, 0.5, pan);
    },
    tick(pan: number) {
      if (!enabled || now() - lastTick < 0.06) return;
      lastTick = now();
      voice(2600, "sine", 0.012, 0.05, pan);
    },
    /** 0..1: how hard the frost is being wiped right now. */
    wipe(speed: number) {
      if (!enabled) return;
      const t = now();
      squeakGain.gain.setTargetAtTime(Math.min(0.09, speed * 0.09), t, 0.03);
      squeakFilter.frequency.setTargetAtTime(1300 + speed * 1600, t, 0.05);
    },
    /** 0..1: how fast the globe is spinning, for the air. */
    motion(speed: number) {
      if (!enabled) return;
      const t = now();
      airGain.gain.setTargetAtTime(0.012 + Math.min(1, speed) * 0.08, t, 0.15);
      airFilter.frequency.setTargetAtTime(500 + Math.min(1, speed) * 1400, t, 0.2);
    },
    /** The frost gives way: a breath of air and a rising shimmer. */
    clear() {
      if (!enabled) return;
      squeakGain.gain.setTargetAtTime(0, now(), 0.05);
      const t = now();
      airGain.gain.cancelScheduledValues(t);
      airGain.gain.setValueAtTime(0.012, t);
      airGain.gain.linearRampToValueAtTime(0.16, t + 0.35);
      airGain.gain.exponentialRampToValueAtTime(0.012, t + 2.2);
      [0, 2, 4, 5, 7, 9, 10].forEach((s, i) => voice(noteFreq(s + 3), "sine", 0.07, 2.4, (i - 3) / 4, 0.12 + i * 0.07));
    },
    /** Every skill lit: a full chord, rolled from the bottom. */
    finale() {
      if (!enabled) return;
      [-5, 0, 2, 4, 5, 7, 9, 10, 12, 14].forEach((s, i) => {
        voice(noteFreq(s), "sine", 0.12, 4, (i - 5) / 6, i * 0.09);
        voice(noteFreq(s) * 2.756, "sine", 0.02, 1.6, (i - 5) / 6, i * 0.09);
      });
      padFilter.frequency.setTargetAtTime(1400, now(), 0.4);
      padFilter.frequency.setTargetAtTime(520, now() + 3, 1.5);
    },
    dispose() {
      enabled = false;
      const t = now();
      master.gain.cancelScheduledValues(t);
      master.gain.setTargetAtTime(0, t, 0.08);
      window.setTimeout(() => {
        for (const o of padOscs) o.stop();
        lfo.stop();
        air.stop();
        squeak.stop();
        void ctx.close();
      }, 400);
    },
  };
}
