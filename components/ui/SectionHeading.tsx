import type { ReactNode } from "react";

import { SmartLink } from "@/components/ui/SmartLink";

interface SectionHeadingProps {
  id: string;
  /** Mono label above the heading, e.g. "Selected work". */
  label: string;
  number?: string;
  children: ReactNode;
  link?: { label: string; href: string };
}

/**
 * Label above an h2, with an optional link that sits on the heading baseline
 * on desktop and on the label row on mobile (which keeps the page short).
 */
export function SectionHeading({ id, label, number, children, link }: SectionHeadingProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 md:items-end md:gap-x-10">
      <p className="label">
        {number ? <span className="text-accent">{number}&nbsp;&nbsp;</span> : null}
        {label}
      </p>
      {link ? (
        <SmartLink
          arrow="forward"
          className="link link-tap col-start-2 row-start-1 md:row-start-2 md:mb-1"
          href={link.href}
        >
          {link.label}
        </SmartLink>
      ) : null}
      <h2
        className={`display row-start-2 max-w-[17em] text-[2rem] leading-[1.06] max-md:col-span-2 md:col-start-1 md:mt-3 md:text-[3.375rem] md:leading-[1.04] ${
          link ? "" : "mt-2.5"
        }`}
        id={id}
      >
        {children}
      </h2>
    </div>
  );
}
