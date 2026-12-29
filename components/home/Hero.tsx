import { ProofBlock } from "@/components/home/ProofBlock";
import { SmartLink } from "@/components/ui/SmartLink";
import { EegStrip } from "@/components/visuals/EegStrip";
import { profile, routes } from "@/src/data";

const { education } = profile;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="shell pt-7 md:pt-16">
      <div className="grid gap-x-6 gap-y-7 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label rise">
            <span className="md:hidden">
              CS · {education.shortSchool} · Class of {education.classOf}
            </span>
            <span className="max-md:hidden">
              {education.field} · {education.school} · Class of {education.classOf}
            </span>
          </p>
          <h1
            className="display rise rise-1 mt-4 text-[2.5rem] leading-[1.02] tracking-[-0.022em] md:mt-6 md:text-[clamp(3.25rem,6vw,5.25rem)]"
            id="hero-title"
          >
            Software engineer and AI researcher who turns <em>research into shipped products.</em>
          </h1>
          <p className="rise rise-2 mt-5 max-w-[33em] text-ink-soft md:mt-7 md:text-[1.1875rem] md:leading-normal">
            {profile.oneLiner}
          </p>
          <div className="rise rise-2 mt-6 flex gap-3 md:mt-7">
            <SmartLink arrow="down" className="btn btn-primary max-sm:flex-1" href="#work">
              See the work
            </SmartLink>
            <SmartLink className="btn max-sm:flex-1" href={routes.contact}>
              Get in touch
            </SmartLink>
          </div>
        </div>
        <div className="rise rise-2 lg:col-span-4 lg:col-start-9 lg:pt-11">
          <ProofBlock />
        </div>
      </div>
      <div className="mt-8 md:mt-16">
        <EegStrip />
      </div>
    </section>
  );
}
