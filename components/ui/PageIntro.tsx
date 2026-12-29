import type { ReactNode } from "react";

interface PageIntroProps {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}

/** Shared opening block for inner pages: label, the page's one h1, a lede. */
export function PageIntro({ label, title, children }: PageIntroProps) {
  return (
    <header className="shell pt-10 md:pt-20">
      <p className="label rise">{label}</p>
      <h1 className="display rise rise-1 mt-4 max-w-[16em] text-[2.5rem] leading-[1.04] md:text-[4rem] md:leading-[1.02]">
        {title}
      </h1>
      {children ? (
        <div className="rise rise-2 mt-5 max-w-[40em] text-ink-soft md:mt-6 md:text-[1.125rem]">
          {children}
        </div>
      ) : null}
    </header>
  );
}
