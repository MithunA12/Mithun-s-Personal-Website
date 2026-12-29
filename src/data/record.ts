import type { LeadershipRole, RecordEntry } from "./types";

export const leadershipRoles: LeadershipRole[] = [
  {
    id: "fremd-hacks",
    organization: "Fremd Hacks",
    role: "Founder and president",
    detail:
      "A student hackathon I founded and ran, focused on building technology for social impact.",
    featured: true,
  },
  {
    id: "debate",
    organization: "Congressional Debate",
    role: "Leadership role, state-level recognition",
  },
  { id: "mun", organization: "Model UN", role: "Leadership role" },
  { id: "taekwondo", organization: "Taekwondo", role: "Instructor" },
  {
    id: "talks",
    organization: "Research talks",
    role: "IEEE MIT URTC, SLEEP and World Sleep",
    omitFromHome: true,
  },
];

/**
 * The full record for /accomplishments. No dates are known, so entries are
 * grouped by category instead of being placed on a dated timeline.
 */
export const recordEntries: RecordEntry[] = [
  {
    id: "award-isef",
    category: "Awards",
    title: "Regeneron ISEF Finalist",
    detail: "Regeneron International Science and Engineering Fair.",
  },
  {
    id: "award-rise",
    category: "Awards",
    title: "Rise Global Fellow",
  },
  {
    id: "award-cac",
    category: "Awards",
    title: "Congressional App Challenge Winner",
  },
  {
    id: "pub-ieee",
    category: "Publications",
    title: "First-author paper, IEEE MIT URTC",
    detail:
      "NeuroHero: EEG and ECG models for prognosis after cardiac arrest.",
    link: {
      label: "IEEE Xplore",
      href: "https://ieeexplore.ieee.org/document/10937579/",
      external: true,
    },
  },
  {
    id: "pub-sleep-medicine",
    category: "Publications",
    title: "Abstract, Sleep Medicine",
    detail: "Sleep phenomics automation.",
    link: {
      label: "ScienceDirect",
      href: "https://www.sciencedirect.com/science/article/pii/S1389945725022920",
      external: true,
    },
  },
  {
    id: "pub-sleep",
    category: "Publications",
    title: "Abstract, SLEEP",
    detail: "Sleep phenomics automation, journal supplement.",
    link: {
      label: "Oxford Academic",
      href: "https://academic.oup.com/sleep/article/48/Supplement_1/A203/8134881",
      external: true,
    },
  },
  {
    id: "product-worldview",
    category: "Products",
    title: "Worldview published on iOS",
    detail: "A social app for political discourse, built and published as sole developer.",
    link: { label: "Project", href: "/portfolio#worldview" },
  },
  {
    id: "product-neurohero",
    category: "Products",
    title: "NeuroHero web app",
    detail:
      "Upload EEG and ECG data, get a model prediction back. A research prototype, not a clinical tool.",
    link: { label: "Project", href: "/portfolio#neurohero" },
  },
  {
    id: "product-sleep",
    category: "Products",
    title: "Sleep phenomics software",
    detail:
      "Automates sleep-signal visualization, annotation and feature computation.",
    link: { label: "Project", href: "/portfolio#sleep-phenomics" },
  },
  {
    id: "product-burst",
    category: "Products",
    title: "EEG burst detection tool",
    detail: "Python tool that detects bursts in a single WFDB-format EEG recording.",
    link: { label: "Project", href: "/portfolio#eeg-burst-detection" },
  },
  {
    id: "lead-fremd",
    category: "Leadership",
    title: "Founder and president, Fremd Hacks",
    detail: "A student hackathon focused on building technology for social impact.",
  },
  {
    id: "lead-debate",
    category: "Leadership",
    title: "Congressional Debate",
    detail: "Leadership role, with state-level recognition.",
  },
  {
    id: "lead-mun",
    category: "Leadership",
    title: "Model UN leadership role",
  },
  {
    id: "lead-taekwondo",
    category: "Leadership",
    title: "Taekwondo instructor",
  },
  {
    id: "talk-urtc",
    category: "Speaking",
    title: "IEEE MIT URTC",
    detail: "Presented the first-author NeuroHero paper.",
  },
  {
    id: "talk-sleep",
    category: "Speaking",
    title: "SLEEP",
    detail: "Research presentation on sleep phenomics automation.",
  },
  {
    id: "talk-world-sleep",
    category: "Speaking",
    title: "World Sleep",
    detail: "Research presentation on sleep phenomics automation.",
  },
];
