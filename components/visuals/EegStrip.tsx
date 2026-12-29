import { makeBurstTrace, toPath } from "@/src/lib/signals";

const WIDTH = 1200;
const HEIGHT = 120;
const AMPLITUDE = 44;

// Generated once at module load from a seeded PRNG: identical on every render.
const trace = makeBurstTrace();
const linePath = toPath(trace.values, WIDTH, HEIGHT, AMPLITUDE);
const bursts = trace.bursts.map((burst) => {
  const from = Math.round(burst.start * (trace.values.length - 1));
  const to = Math.round(burst.end * (trace.values.length - 1));
  return {
    x: burst.start * WIDTH,
    width: (burst.end - burst.start) * WIDTH,
    path: toPath(trace.values, WIDTH, HEIGHT, AMPLITUDE, from, to),
  };
});

/**
 * "Fig. 1": an illustrative burst-suppression EEG with the bursts marked.
 * Pure SVG, rendered on the server. A cover slides away once on load; with
 * reduced motion the figure is simply static.
 */
export function EegStrip() {
  return (
    <figure>
      <div className="relative h-20 overflow-hidden border-t border-b border-t-rule-strong border-b-rule md:h-[120px]">
        <svg
          aria-label="Illustrative EEG trace: long flat stretches interrupted by three short bursts of activity, with the bursts highlighted."
          className="block size-full"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        >
          {bursts.map((burst) => (
            <rect fill="var(--trace-band)" height={HEIGHT} key={burst.x} width={burst.width} x={burst.x} y={0} />
          ))}
          <path
            d={linePath}
            fill="none"
            stroke="var(--trace)"
            strokeLinejoin="round"
            strokeWidth={1.1}
            vectorEffect="non-scaling-stroke"
          />
          {bursts.map((burst) => (
            <path
              d={burst.path}
              fill="none"
              key={burst.x}
              stroke="var(--trace-burst)"
              strokeLinejoin="round"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <div aria-hidden="true" className="wipe absolute inset-0 origin-right scale-x-0 bg-ground" />
      </div>
      <figcaption className="label flex justify-between gap-6 pt-3">
        <span>
          <b className="font-medium text-ink">Fig. 1</b>&nbsp; Illustrative EEG, burst-suppression
          pattern. Not patient data.
        </span>
        <span className="hidden shrink-0 items-center gap-2 lg:inline-flex">
          <span aria-hidden="true" className="h-0.5 w-[18px] bg-[var(--trace-burst)]" />
          Bursts, the events my detection tool marks
        </span>
      </figcaption>
    </figure>
  );
}
