import { ToolkitTable } from "@/components/about/ToolkitTable";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { PageIntro } from "@/components/ui/PageIntro";
import { SmartLink } from "@/components/ui/SmartLink";
import { coreValues, profile, routes, socialLinks } from "@/src/data";
import { pageMetadata } from "@/src/lib/metadata";

export const metadata = pageMetadata({
  title: "About Mithun Arun — background, values and toolkit",
  description:
    "Mithun Arun studies computer science at the University of Illinois Urbana-Champaign. A short bio, the three values he works by, and the languages, frameworks and tools he uses.",
});

const { education } = profile;
const [lead, ...restOfBio] = profile.bio;
const numerals = ["i", "ii", "iii"];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About"
        title={
          <>
            Software engineer, <em>AI researcher, builder.</em>
          </>
        }
      >
        <p>{lead}</p>
      </PageIntro>

      <section aria-labelledby="bio-title" className="shell grid gap-x-6 gap-y-8 pt-10 md:pt-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="label" id="bio-title">
            Background
          </h2>
          {restOfBio.map((paragraph) => (
            <p className="mt-4 max-w-[38em] text-ink-soft md:text-[1.125rem]" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="mt-5 flex flex-wrap gap-x-6">
            <SmartLink arrow="forward" className="link link-tap" href={routes.portfolio}>
              See the work
            </SmartLink>
            <SmartLink arrow="forward" className="link link-tap" href={routes.contact}>
              Get in touch
            </SmartLink>
          </p>
        </div>

        <aside aria-labelledby="education-title" className="tint-lavender self-start p-5 md:p-7 lg:col-span-4 lg:col-start-9">
          <h2 className="label !text-ink" id="education-title">
            Education
          </h2>
          <p className="mt-3 font-serif text-[1.625rem] leading-[1.15] tracking-[-0.01em]">
            {education.school}
          </p>
          <p className="mt-2 text-[0.9375rem] text-ink-soft">
            {education.degree} in {education.field}, class of {education.classOf}
          </p>
          <h3 className="label mt-5 border-t border-rule pt-4">Focus areas</h3>
          <p className="mt-1.5 text-[0.9375rem] leading-normal text-ink-soft">
            {profile.focusAreas.join(", ")}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-5 border-t border-rule pt-2">
            {[socialLinks.github, socialLinks.linkedin].map((link) => (
              <SmartLink className="link link-tap" external href={link.href} key={link.href}>
                {link.label}
              </SmartLink>
            ))}
          </p>
        </aside>
      </section>

      <section aria-labelledby="values-title" className="shell pt-16 md:pt-[120px]">
        <p className="label">Values</p>
        <h2 className="display mt-3 text-[2rem] leading-[1.06] md:text-[3.375rem] md:leading-[1.04]" id="values-title">
          Three things <em>I work by.</em>
        </h2>
        <ol className="mt-8 grid gap-y-6 border-t border-rule-strong md:mt-12 md:grid-cols-3 md:gap-x-6">
          {coreValues.map((value, index) => (
            <li className="pt-5 md:pt-6" key={value.title}>
              <p aria-hidden="true" className="label !text-accent">
                {numerals[index]}
              </p>
              <h3 className="mt-2 font-serif text-[1.75rem] leading-tight tracking-[-0.01em] italic md:text-[2.25rem]">
                {value.title}
              </h3>
              <p className="mt-2 max-w-[22em] text-ink-soft md:text-[1.125rem]">{value.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="toolkit-title" className="shell pt-16 md:pt-[120px]">
        <p className="label">Toolkit</p>
        <h2 className="display mt-3 text-[2rem] leading-[1.06] md:text-[3.375rem] md:leading-[1.04]" id="toolkit-title">
          What I use, <em>and where I used it.</em>
        </h2>
        <div className="mt-8 md:mt-12">
          <ToolkitTable />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
