import { RecordExplorer } from "@/components/record/RecordExplorer";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { PageIntro } from "@/components/ui/PageIntro";
import { SmartLink } from "@/components/ui/SmartLink";
import { recordEntries, routes } from "@/src/data";
import { pageMetadata } from "@/src/lib/metadata";

export const metadata = pageMetadata({
  title: "Accomplishments — awards, publications and leadership | Mithun Arun",
  description:
    "Mithun Arun's record by category: Regeneron ISEF Finalist, Rise Global Fellow, Congressional App Challenge Winner, three publications, shipped products, leadership and research talks.",
});

export default function AccomplishmentsPage() {
  return (
    <>
      <PageIntro
        label="Accomplishments"
        title={
          <>
            The record, <em>by category.</em>
          </>
        }
      >
        <p>
          Awards, publications, products, leadership and speaking. Entries are grouped by type
          rather than placed on a dated timeline, and each publication links to its source.
        </p>
      </PageIntro>

      <div className="shell pt-10 md:pt-16">
        <RecordExplorer entries={recordEntries} />
        <p className="pt-6">
          <SmartLink arrow="forward" className="link link-tap" href={routes.portfolio}>
            See the projects and research behind these
          </SmartLink>
        </p>
      </div>
      <ClosingCta />
    </>
  );
}
