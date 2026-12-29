"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useState } from "react";

import { FilterChips } from "@/components/ui/FilterChips";
import { SmartLink } from "@/components/ui/SmartLink";
import { recordCategories } from "@/src/data";
import type { RecordCategory, RecordEntry } from "@/src/data";

type ActiveCategory = RecordCategory | "All";

/**
 * The record, grouped by category and filterable. Entries carry no dates
 * because none are verified, so this is deliberately not a dated timeline.
 */
export function RecordExplorer({ entries }: { entries: RecordEntry[] }) {
  const [active, setActive] = useState<ActiveCategory>("All");
  const filters: ActiveCategory[] = ["All", ...recordCategories];
  const groups = recordCategories
    .filter((category) => active === "All" || active === category)
    .map((category) => ({
      category,
      items: entries.filter((entry) => entry.category === category),
    }));
  const visibleCount = groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <MotionConfig reducedMotion="user">
      <FilterChips
        active={active}
        label="Filter the record"
        onChange={setActive}
        options={filters.map((filter) => ({
          value: filter,
          count:
            filter === "All"
              ? entries.length
              : entries.filter((entry) => entry.category === filter).length,
        }))}
      />
      <p aria-live="polite" className="label mt-4">
        Showing {visibleCount} of {entries.length} entries
        {active === "All" ? "" : ` in ${active}`}
      </p>

      <div className="mt-4 border-t border-rule-strong">
        <AnimatePresence initial={false} mode="popLayout">
          {groups.map((group) => (
            <motion.section
              animate={{ opacity: 1, y: 0 }}
              aria-labelledby={`record-${group.category}`}
              className="grid gap-x-6 gap-y-4 border-b border-rule py-7 md:py-10 lg:grid-cols-12"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0, y: 12 }}
              key={group.category}
              layout="position"
              transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="flex items-baseline gap-3 lg:col-span-4 lg:block">
                <h2 className="display text-[1.875rem] leading-none md:text-[2.5rem]" id={`record-${group.category}`}>
                  {group.category}
                </h2>
                <p className="label lg:mt-3">
                  {group.items.length} {group.items.length === 1 ? "entry" : "entries"}
                </p>
              </div>
              <ul className="lg:col-span-8">
                {group.items.map((entry) => (
                  <li
                    className="grid gap-x-6 border-b border-rule py-3 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:py-4"
                    key={entry.id}
                  >
                    <div>
                      <h3 className="text-[1.0625rem] leading-snug font-semibold">{entry.title}</h3>
                      {entry.detail ? (
                        <p className="mt-0.5 text-[0.9375rem] leading-normal text-ink-soft">{entry.detail}</p>
                      ) : null}
                    </div>
                    {entry.link ? (
                      <SmartLink
                        aria-label={
                          entry.link.external
                            ? `${entry.title} on ${entry.link.label} (opens in a new tab)`
                            : `${entry.title}: open project`
                        }
                        arrow="forward"
                        className="link link-tap"
                        external={entry.link.external}
                        href={entry.link.href}
                      >
                        {entry.link.label}
                      </SmartLink>
                    ) : null}
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
