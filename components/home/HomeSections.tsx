import { FitColumns } from "@/components/home/Fit";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartLink } from "@/components/ui/SmartLink";
import {
  fitAudiences,
  leadershipRoles,
  metricDefinitions,
  publications,
  routes,
} from "@/src/data";

const sectionSpacing = "shell pt-16 md:pt-[120px]";

export function Fit() {
  return (
    <section aria-labelledby="fit-title" className={sectionSpacing} id="fit">
      <SectionHeading id="fit-title" label="Fit" number="02">
        Two ways to <em>read this page.</em>
      </SectionHeading>
      <FitColumns audiences={fitAudiences} />
    </section>
  );
}

export function InPrint() {
  return (
    <section aria-labelledby="print-title" className={sectionSpacing} id="research">
      <SectionHeading
        id="print-title"
        label="In print"
        link={{ label: "Methods and limits", href: routes.research }}
        number="03"
      >
        Published, presented, and <em>open to checking.</em>
      </SectionHeading>

      <div className="mt-6 grid gap-x-6 gap-y-7 md:mt-12 lg:grid-cols-12">
        <ol className="border-t border-rule-strong lg:col-span-7">
          {publications.map((publication, index) => (
            <li
              className="grid grid-cols-[2.25em_minmax(0,1fr)_auto] items-center gap-x-2 border-b border-rule py-3 md:grid-cols-[3em_minmax(0,1fr)_auto] md:gap-x-6 md:py-5"
              key={publication.id}
            >
              <span aria-hidden="true" className="font-mono text-[0.75rem] text-accent md:self-start md:pt-2">
                [{index + 1}]
              </span>
              <div className="max-md:contents">
                <h3 className="font-serif text-[1.5rem] leading-[1.15] tracking-[-0.01em] md:text-[1.75rem]">
                  {publication.venue}
                </h3>
                <p className="text-[0.9375rem] leading-normal text-ink-soft max-md:col-span-2 max-md:col-start-2 max-md:row-start-2 md:mt-1">
                  <span className="text-muted">{publication.kind}.</span> {publication.summary}
                </p>
              </div>
              <SmartLink
                aria-label={`${publication.venue} ${publication.kind.toLowerCase()} on ${publication.link.label} (opens in a new tab)`}
                className="btn !min-h-11 !px-3 max-md:!gap-1.5 max-md:!text-[0.875rem] md:!px-4"
                external
                href={publication.link.href}
              >
                {publication.link.label}
              </SmartLink>
            </li>
          ))}
        </ol>

        <aside aria-labelledby="metrics-title" className="tint-lavender self-start px-4 py-4 md:p-7 lg:col-span-4 lg:col-start-9">
          <h3 className="label !text-ink" id="metrics-title">
            How the models are judged
          </h3>
          <p className="mt-2 text-[0.9375rem] leading-snug text-ink-soft md:mt-3 md:leading-normal">
            One accuracy figure is not enough for a high-stakes prediction.
          </p>
          <dl className="mt-3 border-t border-rule md:mt-4">
            {metricDefinitions.map((metric) => (
              <div className="border-b border-rule py-2.5 last:border-b-0 last:pb-0 md:py-3" key={metric.name}>
                <dt className="font-mono text-[0.8125rem] font-medium">{metric.name}</dt>
                <dd className="mt-0.5 text-[0.875rem] leading-snug text-ink-soft md:mt-1">{metric.definition}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

const featuredRole = leadershipRoles.find((role) => role.featured);
const otherRoles = leadershipRoles.filter((role) => !role.featured && !role.omitFromHome);

export function Leading() {
  return (
    <section aria-labelledby="leading-title" className={sectionSpacing} id="leadership">
      <SectionHeading
        id="leading-title"
        label="Leading"
        link={{ label: "About me", href: routes.about }}
        number="04"
      >
        Starting things, and <em>standing up to explain them.</em>
      </SectionHeading>

      <div className="mt-6 grid gap-x-6 gap-y-6 md:mt-12 lg:grid-cols-12">
        {featuredRole ? (
          <article className="lg:col-span-5">
            <p className="label">{featuredRole.role}</p>
            <h3 className="display mt-2.5 text-[2rem] leading-none md:text-[2.75rem]">
              {featuredRole.organization}
            </h3>
            <p className="mt-3 max-w-[26em] text-ink-soft">{featuredRole.detail}</p>
          </article>
        ) : null}
        <div className="self-start lg:col-span-6 lg:col-start-7">
          <ul className="border-t border-rule-strong">
          {otherRoles.map((role) => (
            <li
              className="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-baseline gap-x-4 border-b border-rule py-2.5 md:py-3.5"
              key={role.id}
            >
              <h3 className="text-[1rem] leading-snug font-semibold">{role.organization}</h3>
              <p className="text-[0.9375rem] leading-snug text-ink-soft">{role.role}</p>
            </li>
          ))}
          </ul>
          <SmartLink arrow="forward" className="link link-tap mt-2" href={routes.accomplishments}>
            Awards, publications and the full record
          </SmartLink>
        </div>
      </div>
    </section>
  );
}

export function ContactBand() {
  return (
    <section aria-labelledby="contact-title" className="band mt-16 md:mt-[120px]">
      <div className="shell grid gap-x-6 gap-y-6 py-9 md:py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2
            className="display text-[2.25rem] leading-[1.04] md:text-[3.5rem] md:leading-none"
            id="contact-title"
          >
            Hiring engineers, or backing people who <em>ship?</em>
          </h2>
          <p className="mt-4 max-w-[34em] text-ink-soft">
            I am open to software engineering, AI/ML and quantitative technology roles, and to
            accelerator teams taking research to product.
          </p>
        </div>
        <div className="flex flex-col gap-2.5 md:gap-3 lg:col-span-4 lg:col-start-9">
          <SmartLink arrow="forward" className="btn btn-primary" href={routes.contact}>
            Send a message
          </SmartLink>
          <SmartLink className="btn" href={routes.ask}>
            Ask the AI guide first
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
