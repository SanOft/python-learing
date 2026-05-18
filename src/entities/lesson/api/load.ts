import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { frontmatterSchema } from "../model/frontmatter";
import { parseLessonSections } from "./parse";
import type {
  Lesson,
  LessonSummary,
  PhaseMeta,
  WeekMeta,
} from "../model/types";

const CONTENT_ROOT = path.join(process.cwd(), "content", "phases");

export const getAllPhases = cache(async (): Promise<PhaseMeta[]> => {
  const indexPath = path.join(CONTENT_ROOT, "_meta.json");
  const raw = await fs.readFile(indexPath, "utf-8");
  const { phaseOrder } = JSON.parse(raw) as { phaseOrder: string[] };
  const phases = await Promise.all(phaseOrder.map((slug) => safeLoadPhase(slug)));
  return phases.filter((p): p is PhaseMeta => p !== null);
});

async function safeLoadPhase(slug: string): Promise<PhaseMeta | null> {
  try {
    return await getPhase(slug);
  } catch {
    return null;
  }
}

export const getPhase = cache(async (slug: string): Promise<PhaseMeta> => {
  const metaPath = path.join(CONTENT_ROOT, slug, "_meta.json");
  const raw = await fs.readFile(metaPath, "utf-8");
  return JSON.parse(raw) as PhaseMeta;
});

export const getWeek = cache(
  async (phase: string, week: number): Promise<WeekMeta> => {
    const metaPath = path.join(
      CONTENT_ROOT,
      phase,
      `week-${week.toString().padStart(2, "0")}`,
      "_meta.json",
    );
    const raw = await fs.readFile(metaPath, "utf-8");
    return JSON.parse(raw) as WeekMeta;
  },
);

export const getLesson = cache(
  async (phase: string, week: number, slug: string): Promise<Lesson> => {
    const filePath = path.join(
      CONTENT_ROOT,
      phase,
      `week-${week.toString().padStart(2, "0")}`,
      `${slug}.mdx`,
    );
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = matter(raw);
    const frontmatter = frontmatterSchema.parse(parsed.data);
    const { sections, sectionsByTab } = parseLessonSections(parsed.content, frontmatter);

    return {
      frontmatter,
      sections,
      sectionsByTab,
      rawBody: parsed.content,
    };
  },
);

export const getLessonSummariesForWeek = cache(
  async (phase: string, week: number): Promise<LessonSummary[]> => {
    const weekMeta = await getWeek(phase, week);
    const summaries = await Promise.all(
      weekMeta.lessonOrder.map(async (slug) => {
        const lesson = await getLesson(phase, week, slug);
        return {
          phase,
          week,
          slug,
          title: lesson.frontmatter.title,
          day: lesson.frontmatter.day,
          order: lesson.frontmatter.order,
          durationMinutes: lesson.frontmatter.durationMinutes,
        } satisfies LessonSummary;
      }),
    );
    return summaries.sort((a, b) => a.order - b.order);
  },
);
