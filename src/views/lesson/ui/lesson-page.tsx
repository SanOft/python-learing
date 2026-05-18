import { notFound } from "next/navigation";
import { DayShell } from "@widgets/day-shell";
import { TAB_NAMES, type TabName } from "@entities/lesson";
import { getLesson } from "@entities/lesson/server";

interface LessonPageProps {
  phase: string;
  week: number;
  slug: string;
  tab: string;
}

function isTabName(value: string): value is TabName {
  return (TAB_NAMES as readonly string[]).includes(value);
}

export async function LessonPage({ phase, week, slug, tab }: LessonPageProps) {
  if (!isTabName(tab)) {
    notFound();
  }

  let lesson;
  try {
    lesson = await getLesson(phase, week, slug);
  } catch {
    notFound();
  }

  return <DayShell phase={phase} week={week} lesson={lesson} activeTab={tab} />;
}
