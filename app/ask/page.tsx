import { AskMithunChat } from "@/components/chat/AskMithunChat";
import { PageIntro } from "@/components/ui/PageIntro";
import { pageMetadata } from "@/src/lib/metadata";

export const metadata = pageMetadata({
  title: "Ask AI — a guide to Mithun Arun's portfolio",
  description:
    "Ask a portfolio-grounded AI guide about Mithun Arun's research, projects and technical experience. It answers only from the content published on this site.",
});

export default function AskPage() {
  return (
    <>
      <PageIntro
        label="Ask AI"
        title={
          <>
            Ask the guide, <em>skip the scrolling.</em>
          </>
        }
      >
        <p>
          A portfolio-grounded guide to my research and software projects. It answers only from
          what is published on this site and says so when something is not here.
        </p>
      </PageIntro>
      <AskMithunChat />
    </>
  );
}
