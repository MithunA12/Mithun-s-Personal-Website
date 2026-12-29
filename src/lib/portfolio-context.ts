import "server-only";

import {
  coreValues,
  fitAudiences,
  leadershipRoles,
  metricDefinitions,
  profile,
  projects,
  proofPoints,
  publications,
  recordEntries,
  researchThreads,
  routes,
  skillGroups,
  socialLinks,
} from "@/src/data";

/**
 * The only knowledge the Ask AI guide is given. It is built from the same
 * typed data the pages render, so the guide cannot know more than the site
 * says, and it is told plainly what the site does not publish.
 */
export function buildPortfolioContext() {
  return JSON.stringify(
    {
      profile,
      proofPoints,
      projects: projects.map((project) => ({
        title: project.title,
        type: project.kind,
        tagline: project.tagline,
        summary: project.summary,
        problem: project.problem,
        whatWasBuilt: project.built,
        role: project.role,
        stack: project.stack,
        status: project.status.detail,
        evaluatedWith: project.evaluation,
        evidence: project.evidence,
        evidenceNote: project.evidenceNote,
        relevantFor: project.filters,
        featured: project.tier.kind === "featured",
        route: `${routes.portfolio}#${project.slug}`,
      })),
      research: {
        threads: researchThreads,
        publications,
        metricDefinitions,
        note: "No metric values (such as ROC-AUC numbers) are published on this site. They are in the linked papers.",
      },
      leadership: leadershipRoles,
      record: recordEntries,
      fit: fitAudiences,
      coreValues,
      skills: skillGroups,
      links: socialLinks,
      notPublishedOnThisSite: [
        "Email address or phone number (use the contact form)",
        "A resume file",
        "GPA or test scores",
        "Dates for individual accomplishments",
        "An App Store link for Worldview",
      ],
      routes: {
        home: routes.home,
        portfolio: routes.portfolio,
        projects: routes.projects,
        research: routes.research,
        accomplishments: routes.accomplishments,
        about: routes.about,
        askAi: routes.ask,
        contact: routes.contact,
      },
    },
    null,
    2,
  );
}
