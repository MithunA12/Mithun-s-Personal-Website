import { proofPoints } from "@/src/data";

const [headline, ...rest] = proofPoints;
const gridPoints = rest.filter((point) => !point.omitFromHero);

/**
 * The proof block: one lavender panel with a "3×" lead row and an even,
 * hairline-ruled 2×2 beneath it. Every cell uses the same title-over-detail
 * template, and the layout is the same on mobile and desktop.
 */
export function ProofBlock() {
  return (
    <aside aria-label="Proof points" className="tint-lavender px-4 pt-4 pb-1 sm:px-6 lg:px-7 lg:pt-6 lg:pb-2">
      <div className="flex items-center gap-4 pb-4 lg:block lg:pb-5">
        <p
          aria-hidden="true"
          className="font-serif text-[3.25rem] leading-[0.85] tracking-[-0.03em] lg:text-[5.5rem]"
        >
          3×
        </p>
        <div className="lg:mt-4">
          <p className="text-[0.9375rem] leading-snug font-semibold lg:text-[1.0625rem]">
            <span className="sr-only">Three-time </span>
            {headline.title}
          </p>
          <p className="mt-1 text-[0.875rem] leading-snug text-ink-soft">{headline.detail}</p>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 lg:gap-x-6">
        {gridPoints.map((point) => (
          <li className="border-t border-rule py-3 lg:py-4" key={point.id}>
            <p className="font-serif text-[1.25rem] leading-[1.15] tracking-[-0.01em] lg:text-[1.375rem]">
              {point.title}
            </p>
            <p className="mt-1 text-[0.875rem] leading-snug text-ink-soft">{point.detail}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
