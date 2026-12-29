"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { navigation, profile } from "@/src/data";

const headerLinks = navigation.filter((item) => item.primary);

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="border-b border-rule">
      <div className="shell flex min-h-16 flex-wrap items-center justify-between md:min-h-[72px]">
        <Link
          aria-label={`${profile.name}, home`}
          className="inline-flex min-h-11 items-center font-serif text-[1.625rem] leading-none tracking-[-0.01em]"
          href="/"
          onClick={() => setOpen(false)}
        >
          {profile.name}
          <span aria-hidden="true" className="text-accent italic">
            .
          </span>
        </Link>

        <div className="flex items-center gap-1 lg:order-3">
          <ThemeToggle />
          <button
            aria-controls={menuId}
            aria-expanded={open}
            className="label inline-flex min-h-11 min-w-[76px] items-center justify-center rounded-[8px] border border-ink px-3 !text-ink lg:hidden"
            onClick={() => setOpen((value) => !value)}
            ref={buttonRef}
            type="button"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav
          aria-label="Primary"
          className={`${open ? "block" : "hidden"} basis-full border-t border-rule pb-4 lg:order-2 lg:ml-auto lg:mr-2 lg:block lg:basis-auto lg:border-0 lg:pb-0`}
          id={menuId}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-1">
            {headerLinks.map((item) => {
              const current = !item.external && pathname === item.href;
              const className = `flex min-h-12 items-center gap-1.5 border-b border-rule text-[1.0625rem] transition-colors hover:text-accent lg:min-h-11 lg:border-0 lg:px-2.5 lg:text-[0.9375rem] ${
                current ? "text-ink underline decoration-accent decoration-2 underline-offset-8" : "text-ink-soft"
              }`;

              return (
                <li key={item.href}>
                  {item.external ? (
                    <a className={className} href={item.href} rel="noopener noreferrer" target="_blank">
                      {item.label}
                      <span aria-hidden="true" className="arrow arrow-out">
                        ↗
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link
                      aria-current={current ? "page" : undefined}
                      className={className}
                      href={item.href}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
