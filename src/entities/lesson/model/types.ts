export const TAB_NAMES = [
  "mavzu",
  "amaliyot",
  "quizlar",
  "interview",
  "real-life",
  "progress",
] as const;

export type TabName = (typeof TAB_NAMES)[number];

export const TIER_NAMES = ["bronze", "silver", "gold"] as const;
export type Tier = (typeof TIER_NAMES)[number];

export interface LessonFrontmatter {
  phase: string;
  phaseOrder: number;
  week: number;
  day: number;
  order: number;
  slug: string;
  title: string;
  goal: string;
  durationMinutes: number;
  topics: string[];
  prerequisites: string[];
  tasks: {
    bronze: string[];
    silver: string[];
    gold: string[];
  };
  quizCount: number;
  sectionOverrides?: Record<string, TabName>;
}

export interface LessonSection {
  /** H2 number, e.g. "1", "2", "8" */
  number: string;
  /** Original heading text */
  title: string;
  /** Tab this section belongs to */
  tab: TabName;
  /** Raw markdown content under the H2 (no heading line) */
  content: string;
}

export interface Lesson {
  frontmatter: LessonFrontmatter;
  /** All sections, ordered as in source file */
  sections: LessonSection[];
  /** Sections grouped by tab, preserving order */
  sectionsByTab: Record<TabName, LessonSection[]>;
  /** Raw MDX body (post-frontmatter) for fallback rendering */
  rawBody: string;
}

export interface LessonSummary {
  phase: string;
  week: number;
  slug: string;
  title: string;
  day: number;
  order: number;
  durationMinutes: number;
}

export interface WeekMeta {
  phase: string;
  week: number;
  title: string;
  subtitle: string;
  goal: string;
  durationHours: number;
  lessonOrder: string[];
}

export interface PhaseMeta {
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  weeksCount: number;
  estimatedHours: number;
  weekOrder: string[];
}
