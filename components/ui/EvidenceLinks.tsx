import { SmartLink } from "@/components/ui/SmartLink";
import type { Project } from "@/src/data";

/** A project's evidence links, or an honest note when there is nothing public. */
export function EvidenceLinks({ project }: { project: Project }) {
  if (project.evidence.length === 0) return <>{project.evidenceNote}</>;

  // 44px tap targets come from the link height; the negative margins bring
  // the visual gap between stacked links down to about 10px.
  return (
    <span className="-my-[5px] flex flex-wrap gap-x-4">
      {project.evidence.map((link) => (
        <SmartLink
          aria-label={
            link.external ? `${project.title} on ${link.label} (opens in a new tab)` : undefined
          }
          arrow={link.external ? "none" : "forward"}
          className="link -my-1.5 inline-flex min-h-11 items-center gap-1.5"
          external={link.external}
          href={link.href}
          key={link.href}
        >
          {link.label}
        </SmartLink>
      ))}
    </span>
  );
}
