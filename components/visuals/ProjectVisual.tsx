import type { Tint } from "@/src/data";
import { createRng } from "@/src/lib/signals";

const tintClass: Record<Tint, string> = {
  lavender: "tint-lavender",
  mint: "tint-mint",
  sky: "tint-sky",
};

const frame = "h-40 md:h-[200px] overflow-hidden";

/** Worldview: the shipped feature set as a checklist. Real features, no mock UI. */
function FeatureChecklist({ items }: { items: string[] }) {
  return (
    <div className={`${tintClass.mint} ${frame} flex items-center px-4 md:px-8`}>
      <ul aria-label="Shipped features" className="grid w-full grid-cols-2 gap-x-3 gap-y-3.5 md:gap-x-4 md:gap-y-5">
        {items.map((item) => (
          <li className="flex items-center gap-2 text-[0.875rem] leading-tight font-medium whitespace-nowrap md:gap-2.5 md:text-[1.0625rem]" key={item}>
            <svg aria-hidden="true" className="shrink-0" height="16" viewBox="0 0 16 16" width="16">
              <circle cx="8" cy="8" fill="var(--mint-mark)" r="8" />
              <path d="M4.6 8.2l2.3 2.3 4.5-4.8" fill="none" stroke="var(--mint)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const SLEEP_W = 560;
const SLEEP_H = 120;
const sleepSegments = [
  { start: 0.08, end: 0.3, label: "Segment 01" },
  { start: 0.52, end: 0.82, label: "Segment 02" },
];

function buildSleepPath() {
  const random = createRng(5);
  const samples = 280;
  let d = "";
  for (let i = 0; i < samples; i += 1) {
    const t = i / (samples - 1);
    const inSegment = sleepSegments.some((segment) => t >= segment.start && t <= segment.end);
    const slow = Math.sin(t * Math.PI * 2 * 3.2) * (inSegment ? 20 : 7);
    const fast = Math.sin(t * Math.PI * 2 * 21 + 1) * (inSegment ? 6 : 3);
    const y = SLEEP_H / 2 + 8 + slow + fast + (random() - 0.5) * 5;
    d += `${i === 0 ? "M" : "L"}${(t * SLEEP_W).toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

const sleepPath = buildSleepPath();

/** Sleep phenomics: a trace with annotated segments. Illustrative, not data. */
function AnnotatedTrace() {
  return (
    <figure className={`${tintClass.sky} ${frame} relative`}>
      <svg
        aria-label="Illustrative sleep-signal trace with two annotated segments."
        className="block size-full"
        preserveAspectRatio="none"
        role="img"
        viewBox={`0 0 ${SLEEP_W} ${SLEEP_H}`}
      >
        {sleepSegments.map((segment) => (
          <g key={segment.label}>
            <rect
              fill="var(--sky-mark)"
              height={SLEEP_H}
              opacity={0.14}
              width={(segment.end - segment.start) * SLEEP_W}
              x={segment.start * SLEEP_W}
              y={0}
            />
            <line
              stroke="var(--sky-mark)"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              x1={segment.start * SLEEP_W}
              x2={segment.end * SLEEP_W}
              y1={SLEEP_H - 1}
              y2={SLEEP_H - 1}
            />
          </g>
        ))}
        <path
          d={sleepPath}
          fill="none"
          stroke="var(--ink)"
          strokeLinejoin="round"
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {sleepSegments.map((segment) => (
        <span
          aria-hidden="true"
          className="absolute top-2.5 font-mono text-[0.75rem] leading-4 tracking-[0.04em] text-ink-soft"
          key={segment.label}
          style={{ left: `calc(${segment.start * 100}% + 8px)` }}
        >
          {segment.label}
        </span>
      ))}
      <figcaption className="absolute right-3 bottom-2 font-mono text-[0.75rem] leading-4 text-ink-soft">
        Illustrative trace
      </figcaption>
    </figure>
  );
}

interface ProjectVisualProps {
  slug: string;
  /** Feature names for the checklist visual. */
  features?: string[];
}

/** Tinted mini-visual for a featured project, chosen by slug. */
export function ProjectVisual({ slug, features = [] }: ProjectVisualProps) {
  if (slug === "worldview") return <FeatureChecklist items={features} />;
  if (slug === "sleep-phenomics") return <AnnotatedTrace />;
  return null;
}
