import Link from "next/link";

import { navigation, profile, routes } from "@/src/data";

// "Home" first makes eight links: an even two-column grid on mobile.
const footerLinks = [{ label: "Home", href: routes.home, external: false }, ...navigation];

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="shell flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-[34em] text-sm leading-relaxed text-muted">
          {profile.name}. Built with Next.js, TypeScript, Tailwind CSS and Framer Motion; set in
          Instrument Serif and Geist.
        </p>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-4 lg:flex lg:gap-x-1">
            {footerLinks.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    className="inline-flex min-h-11 items-center gap-1 text-[0.9375rem] text-ink-soft transition-colors hover:text-accent lg:px-2.5"
                    href={item.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {item.label}
                    <span aria-hidden="true" className="arrow arrow-out">
                      ↗
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    className="inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] text-ink-soft transition-colors hover:text-accent lg:px-2.5"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
