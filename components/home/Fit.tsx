"use client";

import { useState } from "react";

import type { FitAudience } from "@/src/data";

const marker: Record<FitAudience["id"], string> = {
  hiring: "bg-[var(--sky-mark)]",
  backing: "bg-[var(--peach-mark)]",
};

const shortLabel: Record<FitAudience["id"], string> = {
  hiring: "Hiring an engineer",
  backing: "Backing a builder",
};

/**
 * Two reading paths. Desktop shows both columns split by a hairline; on
 * mobile a two-button switch shows one list at a time to keep the page short.
 */
export function FitColumns({ audiences }: { audiences: FitAudience[] }) {
  const [active, setActive] = useState<FitAudience["id"]>(audiences[0].id);

  return (
    <div className="mt-5 md:mt-12">
      <div
        aria-label="Choose a reading path"
        className="grid grid-cols-2 rounded-[8px] border border-ink p-0.5 md:hidden"
        role="group"
      >
        {audiences.map((audience) => {
          const pressed = audience.id === active;
          return (
            <button
              aria-pressed={pressed}
              className={`min-h-11 rounded-[6px] px-2 text-[0.875rem] font-medium transition-colors ${
                pressed ? "bg-ink text-ground" : "text-ink"
              }`}
              key={audience.id}
              onClick={() => setActive(audience.id)}
              type="button"
            >
              {shortLabel[audience.id]}
            </button>
          );
        })}
      </div>

      <div className="md:grid md:grid-cols-2">
        {audiences.map((audience, index) => (
          <div
            className={`pt-4 md:pt-0 ${audience.id === active ? "" : "max-md:hidden"} ${
              index === 0 ? "md:border-r md:border-rule md:pr-8 lg:pr-12" : "md:pl-8 lg:pl-12"
            }`}
            key={audience.id}
          >
            {/* On mobile the pressed button above already names the list. */}
            <h3 className="font-serif text-[2rem] leading-tight tracking-[-0.01em] italic max-md:sr-only">
              {audience.heading}
            </h3>
            <p className="text-[0.9375rem] text-muted md:mt-1.5">{audience.audience}</p>
            <ul className="mt-3 grid gap-3 md:mt-6 md:gap-5">
              {audience.points.map((point) => (
                <li className="grid grid-cols-[10px_minmax(0,1fr)] gap-x-3.5" key={point.lead}>
                  <span aria-hidden="true" className={`mt-[0.6em] size-2.5 rounded-full ${marker[audience.id]}`} />
                  <span className="text-ink-soft">
                    <strong className="font-semibold text-ink">{point.lead}</strong> {point.body}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
