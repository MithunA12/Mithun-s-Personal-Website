"use client";

import dynamic from "next/dynamic";

import { makeDemoSignal, toPath } from "@/src/lib/signals";

const placeholderPath = toPath(makeDemoSignal("eeg").clean, 720, 200, 52);

/**
 * Static stand-in with the same footprint as the demo. It is what the server
 * renders, what shows while the demo chunk loads, and what a visitor without
 * JavaScript keeps.
 */
function DemoPlaceholder() {
  return (
    <figure className="tint-lavender flex min-h-[429px] flex-col p-3 sm:min-h-[460px] sm:p-5">
      <p className="label flex min-h-12 items-center">NeuroHero pipeline</p>
      <div className="relative mt-3 h-[180px] overflow-hidden rounded-[8px] bg-plot sm:mt-[60px] sm:h-[200px]">
        <svg
          aria-hidden="true"
          className="block size-full"
          preserveAspectRatio="none"
          viewBox="0 0 720 200"
        >
          <path
            d={placeholderPath}
            fill="none"
            stroke="var(--accent)"
            strokeLinejoin="round"
            strokeWidth={1.4}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <figcaption className="mt-3 text-[0.875rem] leading-[1.4] text-ink-soft">
        Five stages: signal in, clean, features, model, output.
        <span className="mt-2 block text-[0.8125rem] leading-snug text-ink-soft">
          Illustrative, synthetic data. Research prototype, not a clinical tool.
        </span>
      </figcaption>
    </figure>
  );
}

const PipelineDemo = dynamic(() => import("@/components/demo/PipelineDemo"), {
  ssr: false,
  loading: DemoPlaceholder,
});

/** Loads the interactive demo in its own chunk, after the page is usable. */
export function PipelineDemoLazy() {
  return <PipelineDemo />;
}
