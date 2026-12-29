import { SmartLink } from "@/components/ui/SmartLink";
import { routes } from "@/src/data";

/**
 * Compact one-row closing for inner pages, in the same language as the
 * homepage contact band but smaller.
 */
export function ClosingCta() {
  return (
    <aside aria-label="Get in touch" className="shell pt-12 pb-16 md:pt-20 md:pb-[120px]">
      <div className="tint-lavender flex flex-col gap-x-8 gap-y-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8 md:py-6">
        <p className="font-serif text-[1.5rem] leading-tight tracking-[-0.01em] md:text-[1.875rem]">
          Hiring engineers, or backing people who <em className="text-accent italic">ship?</em>
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <SmartLink arrow="forward" className="btn btn-primary max-sm:flex-1" href={routes.contact}>
            Get in touch
          </SmartLink>
          <SmartLink className="btn max-sm:flex-1" href={routes.ask}>
            Ask the AI guide
          </SmartLink>
        </div>
      </div>
    </aside>
  );
}
