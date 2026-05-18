/**
 * Client-safe public API of the lesson slice.
 * Server-only loaders (which touch the filesystem) live in `./server`
 * to keep Turbopack from pulling `node:fs` into client bundles.
 */
export type {
  Lesson,
  LessonSection,
  LessonSummary,
  LessonFrontmatter,
  PhaseMeta,
  WeekMeta,
  TabName,
  Tier,
} from "./model/types";
export { TAB_NAMES, TIER_NAMES } from "./model/types";
export { DEFAULT_SECTION_TO_TAB, resolveTabForSection } from "./lib/tab-mapping";
