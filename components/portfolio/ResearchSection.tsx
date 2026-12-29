import { SmartLink } from "@/components/ui/SmartLink";
import { publications, researchThreads } from "@/src/data";

/** Research depth for /portfolio: question, methods, evaluation, limits. */
export function ResearchSection() {
  return (
    <section aria-labelledby="research-title" className="shell scroll-mt-6 pt-16 md:pt-[120px]" id="research">
      <p className="label">Research</p>
      <h2 className="display mt-3 max-w-[17em] text-[2rem] leading-[1.06] md:text-[3.375rem] md:leading-[1.04]" id="research-title">
        Two lines of research, <em>with their limits stated.</em>
      </h2>

      <div className="mt-8 border-t border-rule-strong md:mt-12">
        {researchThreads.map((thread) => {
          const threadPublications = publications.filter((publication) =>
            thread.publicationIds.includes(publication.id),
          );

          return (
            <article className="grid gap-x-6 gap-y-6 border-b border-rule py-8 md:py-12 lg:grid-cols-12" key={thread.slug}>
              <div className="lg:col-span-4 lg:pr-6">
                <h3 className="display text-[1.875rem] leading-[1.05] md:text-[2.5rem]">{thread.title}</h3>
                <h4 className="label mt-5">Published in</h4>
                <ul className="mt-1">
                  {threadPublications.map((publication) => (
                    <li
                      className="flex items-center justify-between gap-x-4 border-b border-rule last:border-b-0"
                      key={publication.id}
                    >
                      <p className="text-[0.9375rem] leading-snug">
                        <span className="font-semibold">{publication.venue}</span>
                        <span className="text-ink-soft"> · {publication.kind}</span>
                      </p>
                      <SmartLink
                        aria-label={`${publication.venue} ${publication.kind.toLowerCase()} on ${publication.link.label} (opens in a new tab)`}
                        className="link link-tap shrink-0"
                        external
                        href={publication.link.href}
                      >
                        {publication.link.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="grid gap-x-8 gap-y-5 md:grid-cols-2 lg:col-span-8">
                <div>
                  <dt className="label">Research question</dt>
                  <dd className="mt-2 text-ink-soft">{thread.question}</dd>
                </div>
                <div>
                  <dt className="label">Methods</dt>
                  <dd className="mt-2 text-ink-soft">
                    <ul className="grid gap-1.5">
                      {thread.methods.map((method) => (
                        <li className="grid grid-cols-[14px_minmax(0,1fr)]" key={method}>
                          <span aria-hidden="true" className="text-accent">
                            –
                          </span>
                          {method}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="label">Evaluation</dt>
                  <dd className="mt-2 text-ink-soft">{thread.evaluation}</dd>
                </div>
                <div>
                  <dt className="label">Limitations</dt>
                  <dd className="mt-2 text-ink-soft">{thread.limitations}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>

      <p className="mt-6 max-w-[60ch] text-[0.9375rem] leading-normal text-muted">
        No metric values are quoted on this site. The figures and their context are in the linked
        publications.
      </p>
    </section>
  );
}
