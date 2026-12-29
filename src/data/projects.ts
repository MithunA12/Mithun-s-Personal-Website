import type { Project } from "./types";

const ieeePaper = {
  label: "IEEE Xplore",
  href: "https://ieeexplore.ieee.org/document/10937579/",
  external: true,
};

/**
 * All six projects. Order is the default order of the explorer on /portfolio.
 * Facts only: no metrics, dates or links beyond what has been verified.
 */
export const projects: Project[] = [
  {
    slug: "neurohero",
    title: "NeuroHero",
    kind: "Research + web app",
    tagline: "AI for prognosis in post-anoxic coma.",
    summary:
      "An EEG and ECG deep-learning pipeline for predicting recovery from coma after cardiac arrest, with a web app that returns a prediction from uploaded recordings.",
    problem:
      "After cardiac arrest, clinicians have to judge whether a comatose patient will recover. That judgment is slow and hard to make consistently.",
    story:
      "I built the EEG and ECG feature-extraction pipeline, trained the deep-learning models with explainability as a design goal, and wrote the web app that returns a prediction from uploaded recordings.",
    built: [
      "An EEG and ECG signal-processing and feature-extraction pipeline.",
      "Deep-learning models trained on EEG, ECG and demographic features, built with explainability as a design goal.",
      "A web app where a user uploads a patient's EEG and ECG data and gets a model prediction back.",
    ],
    role: "First author, researcher and developer",
    stack: ["Python", "TensorFlow", "Flask", "React", "Firebase"],
    methods: ["Signal processing", "Feature engineering", "Model evaluation"],
    status: {
      badge: "Research prototype",
      detail: "Research prototype; not a deployed clinical tool.",
    },
    evaluation: ["ROC-AUC", "PR-AUC", "Sensitivity and specificity"],
    evidence: [ieeePaper],
    filters: ["AI/ML", "Healthcare", "SWE", "Quant-tech"],
    tier: { kind: "featured", tint: "lavender" },
  },
  {
    slug: "worldview",
    title: "Worldview",
    kind: "iOS app",
    tagline: "A social app for political discourse.",
    summary:
      "Posts, comments and likes, plus the parts a social product needs before it can ship: moderation, reporting and account deletion.",
    problem:
      "A social space for political discussion needs more than a feed. It has to handle abuse and give people control of their accounts before it can be published.",
    built: [
      "Posts, comments and likes.",
      "Moderation and reporting.",
      "Account deletion.",
      "Built with Expo and EAS.",
    ],
    features: ["Posts", "Comments", "Likes", "Moderation", "Reporting", "Account deletion"],
    role: "Sole developer",
    stack: ["React Native", "Expo", "Firebase", "EAS"],
    status: {
      badge: "Published on iOS",
      detail: "Built and published on iOS.",
    },
    evidence: [],
    evidenceNote: "No public store link yet.",
    filters: ["SWE", "Product", "Startup"],
    tier: { kind: "featured", tint: "mint" },
  },
  {
    slug: "sleep-phenomics",
    title: "Sleep Phenomics Automation",
    kind: "Research software",
    tagline: "Sleep-signal analysis without the scripting.",
    summary:
      "Software that automates sleep-signal visualization, annotation and feature computation for clinicians and researchers without a computational background.",
    problem:
      "Sleep phenomics depends on signal visualization, annotation and feature computation, which normally takes a computational background that many clinicians and researchers do not have.",
    built: [
      "Automated visualization of sleep signals.",
      "Annotation tooling for those signals.",
      "Automated feature computation.",
    ],
    role: "Researcher and developer",
    stack: ["React", "Signal processing", "Machine learning"],
    methods: ["Feature engineering"],
    status: {
      badge: "2 published abstracts",
      detail: "Research software, described in two published abstracts.",
    },
    evidence: [
      {
        label: "ScienceDirect",
        href: "https://www.sciencedirect.com/science/article/pii/S1389945725022920",
        external: true,
      },
      {
        label: "Oxford Academic",
        href: "https://academic.oup.com/sleep/article/48/Supplement_1/A203/8134881",
        external: true,
      },
    ],
    filters: ["AI/ML", "Healthcare"],
    tier: { kind: "featured", tint: "sky" },
  },
  {
    slug: "eeg-burst-detection",
    title: "EEG Burst Detection Tool",
    kind: "Signal-processing tool",
    tagline: "Finds the bursts in a single EEG recording.",
    summary:
      "A Python signal-processing tool that detects bursts from a single EEG recording in WFDB format.",
    problem:
      "Analysing a burst-suppression EEG starts with knowing where the bursts are in the recording.",
    built: [
      "A Python tool that reads a single WFDB-format EEG recording.",
      "Signal-processing steps that detect the bursts in it.",
    ],
    role: "Developer",
    stack: ["Python", "WFDB", "Signal processing"],
    status: {
      badge: "Working tool",
      detail: "A working Python tool.",
    },
    evidence: [],
    evidenceNote: "No public link yet.",
    filters: ["Quant-tech", "Healthcare"],
    tier: { kind: "also" },
  },
  {
    slug: "student-job-search",
    title: "Student Job Search",
    kind: "Product research",
    tagline: "What a job-search tool for students should cover.",
    summary:
      "Product research and design for a student job-search tool: resume matching, skills-gap analysis, networking support and application tracking.",
    problem:
      "A student's job search spans matching a resume to roles, finding skill gaps, networking and tracking applications.",
    built: [
      "Product research into the student job search.",
      "A product design covering resume matching, skills-gap analysis, networking support and application tracking.",
    ],
    role: "Product researcher and designer",
    stack: ["Product research", "Product design"],
    status: {
      badge: "Concept, not shipped",
      detail: "Product research and concept. Not shipped.",
    },
    evidence: [],
    evidenceNote: "Concept work; there is nothing public to link.",
    filters: ["Product", "Startup"],
    tier: { kind: "also" },
  },
  {
    slug: "this-website",
    title: "This website",
    kind: "Full-stack web app",
    tagline: "The portfolio you are reading.",
    summary:
      "A Next.js site with an Ask AI guide grounded only in site content and a rate-limited, server-side contact form.",
    problem:
      "A portfolio should itself be evidence of engineering judgment: fast on a phone, accessible, and honest about what it claims.",
    built: [
      "A typed content layer that every page and the AI guide render from.",
      "An Ask AI guide that answers only from site content.",
      "A server-side contact form with rate limiting, so no email address is published.",
      "Light and dark themes, and an interactive pipeline demo built from SVG.",
    ],
    role: "Designer and developer",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Redis",
    ],
    status: { badge: "Live", detail: "Live; you are using it." },
    evidence: [
      { label: "Ask AI guide", href: "/ask" },
      { label: "Contact form", href: "/contact" },
    ],
    filters: ["SWE"],
    tier: { kind: "also" },
  },
];

export function getProject(slug: string): Project {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
