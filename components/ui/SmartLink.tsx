import Link from "next/link";
import type { ReactNode } from "react";

interface SmartLinkProps {
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
  /** Arrow drawn after the label; external links always get the out-arrow. */
  arrow?: "forward" | "down" | "none";
  "aria-label"?: string;
}

/** One link component for internal routes, in-page anchors and external sites. */
export function SmartLink({
  href,
  external = false,
  className,
  children,
  arrow = "none",
  "aria-label": ariaLabel,
}: SmartLinkProps) {
  if (external) {
    return (
      <a aria-label={ariaLabel} className={className} href={href} rel="noopener noreferrer" target="_blank">
        <span className="link-text">{children}</span>
        <span aria-hidden="true" className="arrow arrow-out">
          ↗
        </span>
        {ariaLabel ? null : <span className="sr-only">(opens in a new tab)</span>}
      </a>
    );
  }

  const glyph = arrow === "forward" ? "→" : arrow === "down" ? "↓" : null;
  const content = (
    <>
      <span className="link-text">{children}</span>
      {glyph ? (
        <span aria-hidden="true" className="arrow">
          {glyph}
        </span>
      ) : null}
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a aria-label={ariaLabel} className={className} href={href}>
        {content}
      </a>
    );
  }

  return (
    <Link aria-label={ariaLabel} className={className} href={href}>
      {content}
    </Link>
  );
}
