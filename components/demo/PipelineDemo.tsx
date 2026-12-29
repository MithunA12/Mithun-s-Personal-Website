"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import { makeDemoSignal, toPath } from "@/src/lib/signals";
import type { SignalKind } from "@/src/lib/signals";

const WIDTH = 720;
const HEIGHT = 200;
const STEP_MS = 1700;

interface SignalView {
  label: string;
  raw: string;
  clean: string;
  /** Example feature names with made-up bar lengths (percent). */
  features: Array<{ name: string; value: number }>;
  /** Invented marker position for the output stage (percent). */
  marker: number;
}

function buildSignal(kind: SignalKind, amplitude: number, extra: Omit<SignalView, "raw" | "clean">): SignalView {
  const data = makeDemoSignal(kind);
  return {
    ...extra,
    raw: toPath(data.raw, WIDTH, HEIGHT, amplitude),
    clean: toPath(data.clean, WIDTH, HEIGHT, amplitude),
  };
}

// Built once when this lazily loaded chunk is evaluated.
const SIGNALS: Record<SignalKind, SignalView> = {
  eeg: buildSignal("eeg", 52, {
    label: "EEG",
    features: [
      { name: "Delta", value: 78 },
      { name: "Theta", value: 52 },
      { name: "Alpha", value: 34 },
      { name: "Beta", value: 20 },
    ],
    marker: 64,
  }),
  ecg: buildSignal("ecg", 58, {
    label: "ECG",
    features: [
      { name: "Heart rate", value: 58 },
      { name: "HRV", value: 40 },
      { name: "QRS width", value: 30 },
      { name: "QT interval", value: 66 },
    ],
    marker: 58,
  }),
};

const SIGNAL_KINDS: SignalKind[] = ["eeg", "ecg"];

interface Stage {
  short: string;
  title: string;
  describe: (signal: string) => string;
}

const STAGES: Stage[] = [
  {
    short: "Signal",
    title: "Signal in",
    describe: (signal) =>
      `A raw ${signal} recording arrives with noise and baseline drift. In the real app, this is the file a user uploads.`,
  },
  {
    short: "Clean",
    title: "Clean",
    describe: () =>
      "Signal processing removes drift and high-frequency noise so the underlying waveform can be measured.",
  },
  {
    short: "Features",
    title: "Features",
    describe: (signal) =>
      `The recording is cut into windows and each window is summarised. The bars are example ${signal} features with made-up values.`,
  },
  {
    short: "Model",
    title: "Model",
    describe: () =>
      "Deep-learning models take EEG features, ECG features and patient demographics together, built with explainability in mind.",
  },
  {
    short: "Output",
    title: "Output",
    describe: () =>
      "The app returns a prediction. The marker position here is invented; the real models were evaluated on the metrics listed.",
  },
];

const LAST_STAGE = STAGES.length - 1;

const NET_LAYERS = [
  [30, 90, 150],
  [18, 54, 90, 126, 162],
  [18, 54, 90, 126, 162],
  [90],
];
const NET_X = [16, 105, 195, 284];

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Trace({ d, tone }: { d: string; tone: "main" | "ghost" }) {
  return (
    <path
      d={d}
      fill="none"
      opacity={tone === "ghost" ? 0.4 : 1}
      stroke={tone === "ghost" ? "var(--muted)" : "var(--accent)"}
      strokeLinejoin="round"
      strokeWidth={tone === "ghost" ? 1 : 1.4}
      vectorEffect="non-scaling-stroke"
    />
  );
}

function PlotTag({ children, side = "left" }: { children: React.ReactNode; side?: "left" | "right" }) {
  return (
    <span
      className={`absolute top-2 rounded-[4px] bg-plot/85 px-1.5 font-mono text-[0.75rem] leading-5 text-muted ${
        side === "left" ? "left-2" : "right-2"
      }`}
    >
      {children}
    </span>
  );
}

function StageView({ stage, signal }: { stage: number; signal: SignalView }) {
  const svgProps = {
    "aria-hidden": true,
    className: "absolute inset-x-0 top-0 block w-full",
    preserveAspectRatio: "none",
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
  } as const;

  if (stage === 0) {
    return (
      <>
        <svg {...svgProps} style={{ height: "100%" }}>
          <Trace d={signal.raw} tone="main" />
        </svg>
        <PlotTag>raw {signal.label} · synthetic</PlotTag>
      </>
    );
  }

  if (stage === 1) {
    return (
      <>
        <svg {...svgProps} style={{ height: "100%" }}>
          <Trace d={signal.raw} tone="ghost" />
          <Trace d={signal.clean} tone="main" />
        </svg>
        <PlotTag>grey: raw</PlotTag>
        <PlotTag side="right">filtered</PlotTag>
      </>
    );
  }

  if (stage === 2) {
    return (
      <>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 grid h-[46%] grid-cols-6">
          {Array.from({ length: 6 }, (_, index) => (
            <span className="border-r border-dashed border-rule last:border-r-0" key={index} />
          ))}
        </div>
        <svg {...svgProps} style={{ height: "46%" }}>
          <Trace d={signal.clean} tone="main" />
        </svg>
        <PlotTag>6 windows</PlotTag>
        <ul className="absolute inset-x-3 bottom-2.5 grid gap-1 border-t border-rule pt-2 sm:inset-x-4">
          {signal.features.map((feature) => (
            <li className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-2" key={feature.name}>
              <span className="font-mono text-[0.75rem] leading-4 text-muted">{feature.name}</span>
              <span className="block h-1.5 rounded-full bg-lavender">
                <span className="block h-full rounded-full bg-accent" style={{ width: `${feature.value}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </>
    );
  }

  if (stage === 3) {
    return (
      <div className="absolute inset-0 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 sm:gap-4 sm:px-5">
        <ul className="grid gap-2 font-mono text-[0.75rem] leading-4 text-ink-soft">
          {["EEG features", "ECG features", "Demographics"].map((input) => (
            <li className="rounded-[4px] border border-rule px-2 py-1.5" key={input}>
              {input}
            </li>
          ))}
        </ul>
        <svg aria-hidden="true" className="block h-[150px] w-full" preserveAspectRatio="none" viewBox="0 0 300 180">
          {NET_LAYERS.slice(0, -1).flatMap((layer, layerIndex) =>
            layer.flatMap((y1) =>
              NET_LAYERS[layerIndex + 1].map((y2) => (
                <line
                  key={`${layerIndex}-${y1}-${y2}`}
                  opacity={0.35}
                  stroke="var(--muted)"
                  strokeWidth={0.75}
                  vectorEffect="non-scaling-stroke"
                  x1={NET_X[layerIndex]}
                  x2={NET_X[layerIndex + 1]}
                  y1={y1}
                  y2={y2}
                />
              )),
            ),
          )}
          {NET_LAYERS.flatMap((layer, layerIndex) =>
            layer.map((y) => (
              <ellipse
                cx={NET_X[layerIndex]}
                cy={y}
                fill={layerIndex === NET_LAYERS.length - 1 ? "var(--accent)" : "var(--plot)"}
                key={`${layerIndex}-${y}`}
                rx={5}
                ry={6}
                stroke="var(--accent)"
                strokeWidth={1.25}
                vectorEffect="non-scaling-stroke"
              />
            )),
          )}
        </svg>
        <p className="max-w-[84px] rounded-[4px] border border-accent px-2 py-1.5 font-mono text-[0.75rem] leading-4 text-ink">
          Outcome prediction
        </p>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-4 px-4 sm:px-6">
      <p className="text-[0.875rem] leading-snug font-medium">Model output for this synthetic recording</p>
      <div>
        <div className="relative h-2 rounded-full bg-lavender">
          <span
            aria-hidden="true"
            className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-plot bg-accent"
            style={{ left: `${signal.marker}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[0.75rem] leading-4 text-muted">
          <span>poor outcome</span>
          <span>good outcome</span>
        </div>
      </div>
      <p className="font-mono text-[0.75rem] leading-5 text-muted">
        Evaluated with ROC-AUC, PR-AUC, sensitivity / specificity
      </p>
    </div>
  );
}

/**
 * Interactive walk through the NeuroHero pipeline on synthetic data.
 * Keyboard: the signal switch is a radio group, the stages are a tab list
 * (arrow keys, Home, End), and prev/next and Run are ordinary buttons.
 */
export default function PipelineDemo() {
  const [kind, setKind] = useState<SignalKind>("eeg");
  // With reduced motion the demo opens on its final frame and never autoplays.
  const [stage, setStage] = useState(() => (prefersReducedMotion() ? LAST_STAGE : 0));
  const [running, setRunning] = useState(false);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const radioRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (stage >= LAST_STAGE - 1) setRunning(false);
      setStage(Math.min(stage + 1, LAST_STAGE));
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, stage]);

  const signal = SIGNALS[kind];
  const current = STAGES[stage];

  function goTo(next: number) {
    setRunning(false);
    setStage(Math.max(0, Math.min(LAST_STAGE, next)));
  }

  function toggleRun() {
    if (running) {
      setRunning(false);
      return;
    }
    if (prefersReducedMotion()) {
      setStage(LAST_STAGE);
      return;
    }
    setStage(0);
    setRunning(true);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % STAGES.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + STAGES.length) % STAGES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = LAST_STAGE;
    if (next === null) return;
    event.preventDefault();
    goTo(next);
    tabRefs.current[next]?.focus();
  }

  function onRadioKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const next = (index + 1) % SIGNAL_KINDS.length;
    setKind(SIGNAL_KINDS[next]);
    radioRefs.current[next]?.focus();
  }

  const panelId = `${baseId}-panel`;
  const stepperButton =
    "inline-flex size-11 items-center justify-center rounded-[8px] border border-ink text-ink transition-colors hover:bg-ink hover:text-ground disabled:border-rule disabled:text-muted disabled:hover:bg-transparent disabled:hover:text-muted";

  return (
    <section aria-label="NeuroHero pipeline demo" className="tint-lavender p-3 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div aria-label="Input signal" className="inline-flex rounded-[8px] border border-ink p-0.5" role="radiogroup">
          {SIGNAL_KINDS.map((option, index) => {
            const checked = option === kind;
            return (
              <button
                aria-checked={checked}
                className={`min-h-11 min-w-14 rounded-[6px] px-3 font-mono text-[0.8125rem] tracking-[0.04em] transition-colors ${
                  checked ? "bg-ink text-ground" : "text-ink hover:text-accent"
                }`}
                key={option}
                onClick={() => setKind(option)}
                onKeyDown={(event) => onRadioKeyDown(event, index)}
                ref={(node) => {
                  radioRefs.current[index] = node;
                }}
                role="radio"
                tabIndex={checked ? 0 : -1}
                type="button"
              >
                {SIGNALS[option].label}
              </button>
            );
          })}
        </div>
        <button aria-pressed={running} className="btn !min-h-12 !px-4" onClick={toggleRun} type="button">
          <svg aria-hidden="true" height="11" viewBox="0 0 12 12" width="11">
            {running ? (
              <path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" />
            ) : (
              <path d="M2 1l9 5-9 5z" fill="currentColor" />
            )}
          </svg>
          {running ? "Stop" : "Run pipeline"}
        </button>
      </div>

      <div aria-label="Pipeline stages" className="mt-3 grid grid-cols-5 gap-1 max-sm:hidden" role="tablist">
        {STAGES.map((item, index) => {
          const selected = index === stage;
          return (
            <button
              aria-controls={panelId}
              aria-selected={selected}
              className={`min-h-11 border-t-2 pt-1.5 text-left font-mono text-[0.75rem] tracking-[0.04em] transition-colors ${
                selected
                  ? "border-accent text-ink"
                  : index < stage
                    ? "border-ink text-ink-soft hover:text-accent"
                    : "border-rule text-muted hover:text-accent"
              }`}
              id={`${baseId}-tab-${index}`}
              key={item.short}
              onClick={() => goTo(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
            >
              <span className="text-accent">0{index + 1}</span> {item.short}
            </button>
          );
        })}
      </div>

      <div
        aria-labelledby={`${baseId}-tab-${stage}`}
        className="relative mt-3 h-[180px] overflow-hidden rounded-[8px] bg-plot sm:mt-2 sm:h-[200px]"
        id={panelId}
        role="tabpanel"
      >
        <div className="fade-in absolute inset-0" key={`${kind}-${stage}`}>
          <StageView signal={signal} stage={stage} />
        </div>
      </div>

      <div className="mt-2 flex items-center gap-3 sm:mt-3">
        <button
          aria-label="Previous stage"
          className={`${stepperButton} sm:hidden`}
          disabled={stage === 0}
          onClick={() => goTo(stage - 1)}
          type="button"
        >
          <span aria-hidden="true">←</span>
        </button>
        <p className="flex-1 text-[0.9375rem] leading-snug font-semibold max-sm:text-center">
          <span className="font-mono text-[0.75rem] font-normal tracking-[0.04em] text-muted">
            {stage + 1} / {STAGES.length}&nbsp;&nbsp;
          </span>
          {current.title}
        </p>
        <button
          aria-label="Next stage"
          className={`${stepperButton} sm:hidden`}
          disabled={stage === LAST_STAGE}
          onClick={() => goTo(stage + 1)}
          type="button"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <p aria-live="polite" className="mt-1.5 min-h-[4.2em] text-[0.875rem] leading-[1.4] text-ink-soft sm:min-h-[2.8em]">
        {current.describe(signal.label)}
      </p>
      <p className="mt-2 text-[0.8125rem] leading-snug text-ink-soft">
        Illustrative, synthetic data. Research prototype, not a clinical tool.
      </p>
    </section>
  );
}
