import type {
  CoreValue,
  FitAudience,
  NavigationItem,
  Profile,
  ProofPoint,
  SiteLink,
  SkillGroup,
} from "./types";

export const profile: Profile = {
  name: "Mithun Arun",
  positioning:
    "Software engineer and AI/biomedical researcher who turns research into shipped products.",
  oneLiner:
    "Published healthcare-AI research, a shipped iOS app, and a habit of turning research into tools people can use.",
  bio: [
    "I am a computer science student at the University of Illinois Urbana-Champaign. I work where software engineering meets AI and biomedical signal processing.",
    "So far that has meant publishing healthcare-AI research on EEG and ECG signals, building and publishing an iOS app on my own, and founding a student hackathon. The common thread is taking research far enough that someone outside the lab can open it and use it.",
    "Away from the keyboard I have held leadership roles in Congressional Debate and Model UN, and I am a Taekwondo instructor.",
  ],
  education: {
    school: "University of Illinois Urbana-Champaign",
    shortSchool: "UIUC",
    degree: "B.S.",
    field: "Computer Science",
    classOf: 2028,
  },
  focusAreas: [
    "Software engineering",
    "AI/ML",
    "Signal processing",
    "Distributed systems",
    "Product",
  ],
};

// Note: no email address, phone number or resume file is listed anywhere in
// this data. Messages route through the /contact form to a server-only
// CONTACT_EMAIL env var, so the address is never shipped to the browser.
export const socialLinks = {
  github: {
    label: "GitHub",
    href: "https://github.com/MithunA12",
    external: true,
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mithun-arun-14384622a/",
    external: true,
  },
} satisfies Record<string, SiteLink>;

export const routes = {
  home: "/",
  portfolio: "/portfolio",
  projects: "/portfolio#projects",
  research: "/portfolio#research",
  accomplishments: "/accomplishments",
  about: "/values",
  ask: "/ask",
  contact: "/contact",
} as const;

export const navigation: NavigationItem[] = [
  { label: "Portfolio", href: routes.portfolio, primary: true },
  { label: "Accomplishments", href: routes.accomplishments, primary: true },
  { label: "About", href: routes.about, primary: true },
  { label: "Ask AI", href: routes.ask, primary: true },
  { label: "Contact", href: routes.contact, primary: true },
  { ...socialLinks.github, primary: true },
  { ...socialLinks.linkedin, primary: false },
];

/**
 * The first entry is the headline proof; the rest fill the grid beneath it.
 * The hero shows an even 2×2: Worldview is omitted there because the hero
 * sentence beside the grid already says "a shipped iOS app".
 */
export const proofPoints: ProofPoint[] = [
  {
    id: "published",
    title: "Published AI healthcare researcher",
    detail:
      "First-author paper at IEEE MIT URTC; abstracts in SLEEP and Sleep Medicine.",
  },
  { id: "isef", title: "Regeneron ISEF", detail: "Finalist" },
  { id: "rise", title: "Rise", detail: "Global Fellow" },
  { id: "cac", title: "Congressional App Challenge", detail: "Winner" },
  { id: "worldview", title: "Worldview", detail: "Shipped iOS app", omitFromHero: true },
  { id: "fremd-hacks", title: "Fremd Hacks", detail: "Founder and president" },
];

export const fitAudiences: FitAudience[] = [
  {
    id: "hiring",
    heading: "If you are hiring an engineer",
    audience: "SWE, AI/ML and quantitative technology roles.",
    points: [
      {
        lead: "I work across the stack.",
        body: "React and React Native on the client; Flask and Firebase behind it; Python and TensorFlow for models.",
      },
      {
        lead: "I validate before I claim.",
        body: "Models judged on ROC-AUC, PR-AUC, sensitivity and specificity, with the limits stated.",
      },
      {
        lead: "I finish.",
        body: "Worldview shipped on iOS with moderation, reporting and account deletion.",
      },
    ],
  },
  {
    id: "backing",
    heading: "If you are backing a builder",
    audience: "Accelerator partners and startup mentors.",
    points: [
      {
        lead: "I take research to product.",
        body: "NeuroHero did not stop at a paper; it became a web app that returns a prediction from uploaded data.",
      },
      {
        lead: "I build alone when needed.",
        body: "I was the sole developer on Worldview, from first screen to publication.",
      },
      {
        lead: "I gather people.",
        body: "I founded and ran Fremd Hacks, a student hackathon for social-impact technology.",
      },
    ],
  },
];

export const coreValues: CoreValue[] = [
  {
    title: "Build with purpose",
    description: "I start from a meaningful problem and solve it incrementally.",
  },
  {
    title: "Breathe the work",
    description: "I work on what I love.",
  },
  {
    title: "Stay curious",
    description: "I ask a lot of questions.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "Java"],
  },
  {
    label: "Frameworks",
    items: ["React", "Next.js", "React Native", "Expo", "Flask", "TensorFlow"],
  },
  {
    label: "Infra and data",
    items: [
      "Firebase",
      "Redis",
      "Signal processing",
      "Feature engineering",
      "Model evaluation",
    ],
  },
];
