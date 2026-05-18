import type { TabName } from "../model/types";

/**
 * Standard mapping from MD H2 section number → tab.
 * Day 1-6 lessons follow this convention; Day 7 (consolidation) overrides via frontmatter.
 *
 *  1. Bugun nima o'rganamiz   → mavzu
 *  2. Nazariya                 → mavzu
 *  3. Visual / diagram         → mavzu
 *  4. Code-along               → amaliyot
 *  5. Amaliyot tasklar         → amaliyot
 *  6. Refleksiya               → progress
 *  7. Quiz                     → quizlar
 *  8. Senior darajada nazar    → interview
 *  9. Anti-pattern'lar         → real-life
 * 10. Day yakuni — sertifikat  → progress
 * 11. Commit                   → progress
 * 12. Principal lens (Day 7)   → real-life (override)
 */
export const DEFAULT_SECTION_TO_TAB: Record<string, TabName> = {
  "1": "mavzu",
  "2": "mavzu",
  "3": "mavzu",
  "4": "amaliyot",
  "5": "amaliyot",
  "6": "progress",
  "7": "quizlar",
  "8": "interview",
  "9": "real-life",
  "10": "progress",
  "11": "progress",
  "12": "real-life",
  "13": "progress",
  "14": "progress",
};

/** Fallback when a section number isn't in the map */
export const FALLBACK_TAB: TabName = "mavzu";

export function resolveTabForSection(
  sectionNumber: string,
  overrides?: Record<string, TabName>,
): TabName {
  return (
    overrides?.[sectionNumber] ?? DEFAULT_SECTION_TO_TAB[sectionNumber] ?? FALLBACK_TAB
  );
}
