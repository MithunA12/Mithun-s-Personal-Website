/**
 * Shared content types for the portfolio. Every page and the Ask AI guide
 * render from data that satisfies these types; nothing is hardcoded in pages.
 */

export interface SiteLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavigationItem extends SiteLink {
  /** Shown in the header. Footer shows every item. */
  primary: boolean;
}

export interface Education {
  school: string;
  shortSchool: string;
  degree: string;
  field: string;
  classOf: number;
}

export interface Profile {
  name: string;
  positioning: string;
  oneLiner: string;
  /** First-person paragraphs for the About page. */
  bio: string[];
  education: Education;
  focusAreas: string[];
}

export interface ProofPoint {
  id: string;
  title: string;
  detail: string;
  /** Left out of the hero grid when the hero text beside it already says it. */
  omitFromHero?: boolean;
}

export const projectFilters = [
  "SWE",
  "AI/ML",
  "Quant-tech",
  "Healthcare",
  "Product",
  "Startup",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export type Tint = "lavender" | "mint" | "sky";

export type ProjectTier =
  | { kind: "featured"; tint: Tint }
  | { kind: "also" };

export interface Project {
  slug: string;
  title: string;
  /** Short type line, e.g. "Research + web app". */
  kind: string;
  /** One italic line under the title. */
  tagline: string;
  /** One sentence used where space is tight. */
  summary: string;
  problem: string;
  /** Optional first-person paragraph for the homepage feature. */
  story?: string;
  built: string[];
  /** Short feature names, where a project has a clear shipped feature set. */
  features?: string[];
  role: string;
  stack: string[];
  /** Techniques practised on the project that are not tools in the stack. */
  methods?: string[];
  /** Short badge text plus the longer honest status. */
  status: { badge: string; detail: string };
  evaluation?: string[];
  evidence: SiteLink[];
  /** Shown when there is no public link, so the gap is stated, not hidden. */
  evidenceNote?: string;
  filters: ProjectFilter[];
  tier: ProjectTier;
}

export interface Publication {
  id: string;
  venue: string;
  kind: "First-author paper" | "Abstract";
  summary: string;
  presentedAt: string;
  projectSlug: string;
  link: SiteLink;
}

export interface ResearchThread {
  slug: string;
  title: string;
  question: string;
  methods: string[];
  evaluation: string;
  limitations: string;
  publicationIds: string[];
}

export interface MetricDefinition {
  name: string;
  definition: string;
}

export const recordCategories = [
  "Awards",
  "Publications",
  "Products",
  "Leadership",
  "Speaking",
] as const;

export type RecordCategory = (typeof recordCategories)[number];

export interface RecordEntry {
  id: string;
  category: RecordCategory;
  title: string;
  /** Omitted when the title already says everything that is verified. */
  detail?: string;
  link?: SiteLink;
}

export interface LeadershipRole {
  id: string;
  organization: string;
  role: string;
  detail?: string;
  featured?: boolean;
  /** Left off the homepage when another homepage section already covers it. */
  omitFromHome?: boolean;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface FitAudience {
  id: "hiring" | "backing";
  heading: string;
  audience: string;
  points: Array<{ lead: string; body: string }>;
}
