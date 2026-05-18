import type { TabName } from "@entities/lesson";

export const routes = {
  home: () => "/",
  dashboard: () => "/",
  plan: () => "/plan",
  playground: () => "/playground",
  notes: () => "/notes",
  stats: () => "/stats",
  settings: () => "/settings",
  phase: (phase: string) => `/${phase}`,
  week: (phase: string, week: number) =>
    `/${phase}/week-${week.toString().padStart(2, "0")}`,
  lesson: (phase: string, week: number, slug: string, tab: TabName = "mavzu") =>
    `/${phase}/week-${week.toString().padStart(2, "0")}/${slug}/${tab}`,
} as const;
