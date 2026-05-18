import type { Lesson, LessonSection, TabName } from "../model/types";
import { TAB_NAMES } from "../model/types";
import { resolveTabForSection } from "../lib/tab-mapping";
import type { LessonFrontmatter } from "../model/types";

const H2_REGEX = /^##\s+(\d+)\.\s+(.+?)\s*$/;

/**
 * Splits a lesson markdown body into H2-numbered sections and maps each to a tab.
 * Source files use `## 1. Title`, `## 2. Title`, ... convention.
 */
export function parseLessonSections(
  body: string,
  frontmatter: LessonFrontmatter,
): { sections: LessonSection[]; sectionsByTab: Record<TabName, LessonSection[]> } {
  const lines = body.split("\n");
  const sections: LessonSection[] = [];

  let current: { number: string; title: string; lines: string[] } | null = null;

  for (const line of lines) {
    const match = H2_REGEX.exec(line);
    if (match) {
      if (current) {
        sections.push(toSection(current, frontmatter));
      }
      current = {
        number: match[1] ?? "",
        title: match[2] ?? "",
        lines: [],
      };
      continue;
    }
    if (current) {
      current.lines.push(line);
    }
  }
  if (current) {
    sections.push(toSection(current, frontmatter));
  }

  const sectionsByTab = groupByTab(sections);
  return { sections, sectionsByTab };
}

function toSection(
  raw: { number: string; title: string; lines: string[] },
  frontmatter: LessonFrontmatter,
): LessonSection {
  return {
    number: raw.number,
    title: raw.title,
    tab: resolveTabForSection(raw.number, frontmatter.sectionOverrides),
    content: stripLeadingSeparators(raw.lines.join("\n")).trim(),
  };
}

function stripLeadingSeparators(content: string): string {
  return content.replace(/^(\s*---\s*\n)+/m, "");
}

function groupByTab(sections: LessonSection[]): Record<TabName, LessonSection[]> {
  const result = Object.fromEntries(TAB_NAMES.map((t) => [t, [] as LessonSection[]])) as Record<
    TabName,
    LessonSection[]
  >;
  for (const section of sections) {
    result[section.tab].push(section);
  }
  return result;
}

export type ParsedLesson = Pick<Lesson, "sections" | "sectionsByTab">;
