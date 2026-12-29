import type { MetricDefinition, Publication, ResearchThread } from "./types";

export const publications: Publication[] = [
  {
    id: "ieee-urtc",
    venue: "IEEE MIT URTC",
    kind: "First-author paper",
    summary:
      "EEG and ECG models for prognosis after cardiac arrest (NeuroHero).",
    presentedAt: "IEEE MIT Undergraduate Research Technology Conference",
    projectSlug: "neurohero",
    link: {
      label: "IEEE Xplore",
      href: "https://ieeexplore.ieee.org/document/10937579/",
      external: true,
    },
  },
  {
    id: "sleep-medicine",
    venue: "Sleep Medicine",
    kind: "Abstract",
    summary: "Sleep phenomics automation, presented at World Sleep.",
    presentedAt: "World Sleep",
    projectSlug: "sleep-phenomics",
    link: {
      label: "ScienceDirect",
      href: "https://www.sciencedirect.com/science/article/pii/S1389945725022920",
      external: true,
    },
  },
  {
    id: "sleep-journal",
    venue: "SLEEP",
    kind: "Abstract",
    summary:
      "Sleep phenomics automation, in the SLEEP meeting supplement.",
    presentedAt: "SLEEP meeting",
    projectSlug: "sleep-phenomics",
    link: {
      label: "Oxford Academic",
      href: "https://academic.oup.com/sleep/article/48/Supplement_1/A203/8134881",
      external: true,
    },
  },
];

/** The depth view of the research, shown on /portfolio only. */
export const researchThreads: ResearchThread[] = [
  {
    slug: "coma-prognosis",
    title: "Prognosis after cardiac arrest",
    question:
      "Can EEG, ECG and demographic features together support a faster, more consistent judgment of whether a comatose patient will recover?",
    methods: [
      "EEG and ECG signal processing",
      "Feature extraction",
      "Deep-learning models on EEG, ECG and demographic features",
      "Model building aimed at explainability",
    ],
    evaluation:
      "Judged on ROC-AUC, PR-AUC, sensitivity and specificity rather than a single accuracy figure. The numbers are in the paper, not on this page.",
    limitations:
      "A research prototype. It has not been deployed or validated as a clinical tool, and nothing here should be read as clinical guidance.",
    publicationIds: ["ieee-urtc"],
  },
  {
    slug: "sleep-phenomics",
    title: "Sleep phenomics automation",
    question:
      "Can sleep-signal visualization, annotation and feature computation be automated so that people without a computational background can use sleep phenomics?",
    methods: [
      "Sleep-signal processing",
      "Automated annotation and feature computation",
      "Machine learning",
      "A React interface for non-programmers",
    ],
    evaluation:
      "Reported in two published abstracts. The abstracts carry the results; this page does not restate them.",
    limitations:
      "Published as conference abstracts, which are short-form. Research software, not a clinical product.",
    publicationIds: ["sleep-medicine", "sleep-journal"],
  },
];

export const metricDefinitions: MetricDefinition[] = [
  {
    name: "ROC-AUC",
    definition:
      "How well the model ranks outcomes across every decision threshold.",
  },
  {
    name: "PR-AUC",
    definition:
      "Precision against recall; it matters most when one outcome is rare.",
  },
  {
    name: "Sensitivity / specificity",
    definition:
      "At a set threshold: the true cases caught, and the non-cases ruled out.",
  },
];
