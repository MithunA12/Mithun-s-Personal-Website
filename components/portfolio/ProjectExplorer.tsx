"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useState } from "react";

import { FilterChips } from "@/components/ui/FilterChips";
import { EvidenceLinks } from "@/components/ui/EvidenceLinks";
import { MetaList } from "@/components/ui/MetaList";
import { projectFilters } from "@/src/data";
import type { Project, ProjectFilter } from "@/src/data";

type ActiveFilter = ProjectFilter | "All";

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="grid gap-x-6 gap-y-5 py-8 md:py-12 lg:grid-cols-12">
      <div className="lg:col-span-4 lg:pr-6">
        <p className="label">{project.kind}</p>
        <h3 className="display mt-3 text-[1.875rem] leading-[1.05] md:text-[2.5rem]">{project.title}</h3>
        <p className="mt-2 font-serif text-[1.25rem] leading-tight text-ink-soft italic md:text-[1.375rem]">
          {project.tagline}
        </p>
        <p className="label mt-4">
          <span className="sr-only">Relevant for: </span>
          {project.filters.join(" · ")}
        </p>
      </div>

      <div className="lg:col-span-8">
        <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
          <div>
            <h4 className="label">Problem</h4>
            <p className="mt-2 text-ink-soft">{project.problem}</p>
          </div>
          <div>
            <h4 className="label">What I built</h4>
            <ul className="mt-2 grid gap-1.5 text-ink-soft">
              {project.built.map((item) => (
                <li className="grid grid-cols-[14px_minmax(0,1fr)]" key={item}>
                  <span aria-hidden="true" className="text-accent">
                    –
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <MetaList
          className="mt-6"
          items={[
            { label: "Role", value: project.role },
            { label: "Stack", value: project.stack.join(", ") },
            { label: "Status", value: project.status.detail },
            { label: "Evidence", value: <EvidenceLinks project={project} /> },
          ]}
          layout="columns"
        />
      </div>
    </article>
  );
}

/**
 * Filterable list of every project. Filters are real buttons with
 * aria-pressed; the list reflows with a short layout animation that is
 * disabled for visitors who prefer reduced motion.
 */
export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ActiveFilter>("All");
  const filters: ActiveFilter[] = ["All", ...projectFilters];
  const visible = active === "All" ? projects : projects.filter((project) => project.filters.includes(active));

  return (
    <MotionConfig reducedMotion="user">
      <FilterChips
        active={active}
        label="Filter projects"
        onChange={setActive}
        options={filters.map((filter) => ({
          value: filter,
          count:
            filter === "All"
              ? projects.length
              : projects.filter((project) => project.filters.includes(filter)).length,
        }))}
      />
      <p aria-live="polite" className="label mt-4">
        Showing {visible.length} of {projects.length} projects
        {active === "All" ? "" : ` for ${active}`}
      </p>

      <ul className="mt-4 border-t border-rule-strong">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((project) => (
            <motion.li
              animate={{ opacity: 1, y: 0 }}
              className="scroll-mt-6 border-b border-rule"
              exit={{ opacity: 0 }}
              id={project.slug}
              initial={{ opacity: 0, y: 12 }}
              key={project.slug}
              layout="position"
              transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <ProjectEntry project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}
