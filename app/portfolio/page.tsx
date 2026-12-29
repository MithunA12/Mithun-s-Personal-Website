import { ProjectExplorer } from "@/components/portfolio/ProjectExplorer";
import { ResearchSection } from "@/components/portfolio/ResearchSection";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { PageIntro } from "@/components/ui/PageIntro";
import { projects } from "@/src/data";
import { pageMetadata } from "@/src/lib/metadata";

export const metadata = pageMetadata({
  title: "Portfolio — projects and research by Mithun Arun",
  description:
    "Six projects with the problem, what was built, role, stack, status and evidence, plus the healthcare-AI research behind them: methods, evaluation and limitations.",
});

export default function PortfolioPage() {
  return (
    <>
      <PageIntro
        label="Portfolio"
        title={
          <>
            The work, <em>in full.</em>
          </>
        }
      >
        <p>
          Every project with the problem, what I built, my role, the stack and where to check it.
          Filter by what you are looking for; the research behind two of the projects follows.
        </p>
      </PageIntro>

      <section aria-labelledby="projects-title" className="shell scroll-mt-6 pt-10 md:pt-16" id="projects">
        <h2 className="sr-only" id="projects-title">
          Projects
        </h2>
        <ProjectExplorer projects={projects} />
      </section>

      <ResearchSection />
      <ClosingCta />
    </>
  );
}
