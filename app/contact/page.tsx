import { ContactForm } from "@/components/contact/ContactForm";
import { PageIntro } from "@/components/ui/PageIntro";
import { SmartLink } from "@/components/ui/SmartLink";
import { routes, socialLinks } from "@/src/data";
import { pageMetadata } from "@/src/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Mithun Arun",
  description:
    "Send Mithun Arun a message about software engineering, AI/ML or quantitative technology roles, or about taking research to product. Also on GitHub and LinkedIn.",
});

const elsewhere = [socialLinks.github, socialLinks.linkedin];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        label="Contact"
        title={
          <>
            Start a conversation about <em>engineering, research or product.</em>
          </>
        }
      >
        <p>
          Send a message below. It goes straight to my inbox, and my email address is never
          published on this site.
        </p>
      </PageIntro>

      <section
        aria-label="Contact form and profiles"
        className="shell grid gap-x-6 gap-y-10 pt-10 pb-16 md:pt-16 md:pb-[120px] lg:grid-cols-12 lg:items-start"
      >
        <div className="lg:col-span-8">
          <ContactForm />
        </div>
        <div className="lg:col-span-3 lg:col-start-10">
          <h2 className="label">Elsewhere</h2>
          <ul className="mt-3 border-t border-rule-strong">
            {elsewhere.map((link) => (
              <li className="border-b border-rule" key={link.href}>
                <SmartLink className="link link-tap w-full justify-between" external href={link.href}>
                  {link.label}
                </SmartLink>
              </li>
            ))}
            <li className="border-b border-rule">
              <SmartLink arrow="forward" className="link link-tap w-full justify-between" href={routes.ask}>
                Ask the AI guide
              </SmartLink>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
