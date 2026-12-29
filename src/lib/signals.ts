/**
 * Deterministic synthetic signals for the site's illustrative graphics.
 * Nothing here is patient data: every trace is generated from a seeded PRNG so
 * the server render, the client render and every reload draw the same picture.
 */

export type SignalKind = "eeg" | "ecg";

export interface DemoSignal {
  raw: number[];
  clean: number[];
}

const TAU = Math.PI * 2;

/** mulberry32: small seeded PRNG returning values in [0, 1). */
export function createRng(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function bump(x: number, mean: number, spread: number): number {
  const d = (x - mean) / spread;
  return Math.exp((-d * d) / 2);
}

/** One stylised heartbeat (P, QRS, T) over phase 0..1. */
function heartbeat(phase: number): number {
  return (
    0.12 * bump(phase, 0.2, 0.035) -
    0.14 * bump(phase, 0.365, 0.012) +
    bump(phase, 0.4, 0.014) -
    0.24 * bump(phase, 0.44, 0.014) +
    0.3 * bump(phase, 0.68, 0.06)
  );
}

/** Raw (noisy, drifting) and cleaned versions of a short EEG or ECG trace. */
export function makeDemoSignal(kind: SignalKind, samples = 360): DemoSignal {
  const random = createRng(kind === "eeg" ? 7 : 23);
  const raw: number[] = [];
  const clean: number[] = [];

  for (let i = 0; i < samples; i += 1) {
    const t = i / (samples - 1);
    const noise = random() - 0.5;

    if (kind === "eeg") {
      const envelope = 0.55 + 0.45 * Math.sin(TAU * t * 1.5 + 0.6);
      const core =
        0.5 * Math.sin(TAU * t * 4 + 0.4) +
        0.34 * envelope * Math.sin(TAU * t * 11 + 1.1) +
        0.14 * Math.sin(TAU * t * 23);
      raw.push(core + noise * 0.6 + 0.55 * Math.sin(TAU * t * 0.7 + 1));
      clean.push(core * 1.15);
    } else {
      const core = heartbeat((t * 5.4 + 0.15) % 1) * 1.5 - 0.3;
      raw.push(core + noise * 0.3 + 0.45 * Math.sin(TAU * t * 0.8));
      clean.push(core);
    }
  }

  return { raw, clean };
}

/** SVG path for a series of values in roughly [-1, 1], centred vertically. */
export function toPath(
  values: number[],
  width: number,
  height: number,
  amplitude: number,
  from = 0,
  to = values.length - 1,
): string {
  let d = "";
  for (let i = from; i <= to; i += 1) {
    const x = ((i / (values.length - 1)) * width).toFixed(1);
    const y = (height / 2 - values[i] * amplitude).toFixed(1);
    d += `${i === from ? "M" : "L"}${x} ${y}`;
  }
  return d;
}

export interface BurstTrace {
  values: number[];
  /** Burst windows as fractions of the trace length. */
  bursts: Array<{ start: number; end: number }>;
}

/**
 * A burst-suppression style EEG: long near-flat stretches interrupted by
 * short bursts of activity. Used by the homepage "Fig. 1" strip.
 */
export function makeBurstTrace(samples = 480, seed = 11): BurstTrace {
  const random = createRng(seed);
  const bursts = [
    { start: 0.125, end: 0.21 },
    { start: 0.44, end: 0.56 },
    { start: 0.78, end: 0.85 },
  ];
  const values: number[] = [];

  for (let i = 0; i < samples; i += 1) {
    const t = i / (samples - 1);
    const burst = bursts.find((window) => t >= window.start && t <= window.end);
    const drift = 0.04 * Math.sin(TAU * t * 2.2);

    if (burst) {
      const local = (t - burst.start) / (burst.end - burst.start);
      const envelope = Math.sin(Math.PI * local) ** 0.6;
      values.push(drift + envelope * (random() - 0.5) * 1.7);
    } else {
      values.push(drift + (random() - 0.5) * 0.07);
    }
  }

  return { values, bursts };
}
