import { Hero } from "@/components/home/Hero";
import { ContactBand, Fit, InPrint, Leading } from "@/components/home/HomeSections";
import { SelectedWork } from "@/components/home/SelectedWork";
import { profile, socialLinks } from "@/src/data";

// Person structured data. No "url" is set because no production domain is
// configured in this repository.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  description: profile.positioning,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: profile.education.school,
  },
  knowsAbout: profile.focusAreas,
  sameAs: [socialLinks.github.href, socialLinks.linkedin.href],
};

export default function Home() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
      <Hero />
      <SelectedWork />
      <Fit />
      <InPrint />
      <Leading />
      <ContactBand />
    </>
  );
}
