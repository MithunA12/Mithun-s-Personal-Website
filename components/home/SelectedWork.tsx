import { PipelineDemoLazy } from "@/components/demo/PipelineDemoLazy";
import { EvidenceLinks } from "@/components/ui/EvidenceLinks";
import { MetaList } from "@/components/ui/MetaList";
import type { MetaItem } from "@/components/ui/MetaList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { getProject, projects, routes } from "@/src/data";
import type { Project } from "@/src/data";

function Eyebrow({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <span className="label">{project.kind}</span>
      <span className="badge">{project.status.badge}</span>
    </p>
  );
}

function NeuroHeroFeature() {
  const project = getProject("neurohero");
  const meta: MetaItem[] = [
    { label: "Role", value: project.role },
    { label: "Stack", value: project.stack.join(", ") },
    { label: "Evaluated", value: (project.evaluation ?? []).join(", ") },
    { label: "Evidence", value: <EvidenceLinks project={project} /> },
  ];

  return (
    <article className="border-t border-rule-strong pt-7 md:pt-12">
      <div className="grid gap-x-6 gap-y-6 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:pr-8">
          <Eyebrow project={project} />
          <h3 className="display mt-3 text-[2.25rem] leading-none md:text-[2.75rem]">{project.title}</h3>
          <p className="mt-2.5 font-serif text-[1.3125rem] leading-tight text-ink-soft italic md:text-[1.5rem]">
            {project.tagline}
          </p>
          <p className="mt-4 text-ink-soft md:mt-5">{project.problem}</p>
          {project.story ? <p className="mt-3 text-ink-soft">{project.story}</p> : null}
        </div>
        <div className="lg:col-span-6">
          <PipelineDemoLazy />
        </div>
      </div>
      <MetaList className="mt-6 md:mt-10" items={meta} layout="columns" />
    </article>
  );
}

function PairedFeature({ project }: { project: Project }) {
  const meta: MetaItem[] = [
    { label: "Role", value: project.role },
    { label: "Stack", value: project.stack.join(", ") },
    { label: "Evidence", value: <EvidenceLinks project={project} /> },
  ];

  return (
    <article className="flex h-full flex-col">
      <ProjectVisual features={project.features} slug={project.slug} />
      <div className="mt-5 md:mt-6">
        <Eyebrow project={project} />
      </div>
      <h3 className="display mt-3 text-[1.75rem] leading-[1.05] md:text-[2.25rem]">{project.title}</h3>
      <p className="mt-2 font-serif text-[1.25rem] leading-tight text-ink-soft italic md:text-[1.375rem]">
        {project.tagline}
      </p>
      <p className="mt-3 text-ink-soft">{project.summary}</p>
      <div className="mt-auto pt-4 md:pt-6">
        <MetaList items={meta} />
      </div>
    </article>
  );
}

const pair = [getProject("worldview"), getProject("sleep-phenomics")];
const also = [getProject("eeg-burst-detection"), getProject("student-job-search")];

export function SelectedWork() {
  return (
    <section aria-labelledby="work-title" className="shell scroll-mt-4 pt-16 md:pt-[120px]" id="work">
      <SectionHeading
        id="work-title"
        label="Selected work"
        link={{ label: `All ${projects.length} projects`, href: routes.portfolio }}
        number="01"
      >
        From a question <em>to something that runs.</em>
      </SectionHeading>

      <div className="mt-6 md:mt-12">
        <NeuroHeroFeature />
      </div>

      <div className="mt-8 grid gap-y-8 md:mt-12 md:grid-cols-2 md:border-t md:border-rule md:pt-12">
        <div className="md:border-r md:border-rule md:pr-8 lg:pr-12">
          <PairedFeature project={pair[0]} />
        </div>
        <div className="md:pl-8 lg:pl-12">
          <PairedFeature project={pair[1]} />
        </div>
      </div>

      <div className="mt-8 md:mt-12">
        <h3 className="label">Also</h3>
        <ul className="mt-3 border-t border-rule">
          {also.map((project) => (
            <li
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-0.5 border-b border-rule py-3 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)] md:gap-x-6 md:py-4"
              key={project.slug}
            >
              <p className="font-serif text-[1.375rem] leading-tight tracking-[-0.01em]">{project.title}</p>
              <p className="text-[0.9375rem] leading-normal text-ink-soft max-md:col-span-2 max-md:row-start-2">
                {project.tagline}
              </p>
              <p className="label text-right">{project.status.badge}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
