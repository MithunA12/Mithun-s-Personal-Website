"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const THEME_EVENT = "themechange";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function readTheme(): Theme {
  const chosen = document.documentElement.getAttribute("data-theme");
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener("change", onChange);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

/**
 * Follows the system theme until the visitor chooses one; the choice is saved
 * and applied before paint by the inline script in the root layout.
 */
export function ThemeToggle() {
  // null on the server and during hydration, so markup always matches.
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);
  const next: Theme = theme === "dark" ? "light" : "dark";

  function toggle() {
    const target: Theme = readTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", target);
    try {
      localStorage.setItem("theme", target);
    } catch {
      // Storage can be unavailable (private mode); the theme still switches.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      aria-label={theme ? `Switch to ${next} theme` : "Switch colour theme"}
      className="inline-flex size-11 items-center justify-center rounded-[8px] text-ink-soft transition-colors hover:text-accent"
      onClick={toggle}
      type="button"
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="18"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
        viewBox="0 0 20 20"
        width="18"
      >
        {/* Half-filled disc: reads as "theme" in either state, so no icon swap is needed. */}
        <circle cx="10" cy="10" r="7.25" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" stroke="none" />
      </svg>
    </button>
  );
}
