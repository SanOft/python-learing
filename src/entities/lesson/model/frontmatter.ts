import { z } from "zod";
import { TAB_NAMES } from "./types";

export const frontmatterSchema = z.object({
  phase: z.string(),
  phaseOrder: z.number().int().nonnegative(),
  week: z.number().int().positive(),
  day: z.number().int().positive(),
  order: z.number().int().positive(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  goal: z.string().min(1),
  durationMinutes: z.number().int().positive(),
  topics: z.array(z.string()).default([]),
  prerequisites: z.array(z.string()).default([]),
  tasks: z
    .object({
      bronze: z.array(z.string()).default([]),
      silver: z.array(z.string()).default([]),
      gold: z.array(z.string()).default([]),
    })
    .default({ bronze: [], silver: [], gold: [] }),
  quizCount: z.number().int().nonnegative().default(0),
  sectionOverrides: z.record(z.string(), z.enum(TAB_NAMES)).optional(),
});
