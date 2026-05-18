import { setRequestLocale } from "next-intl/server";
import { LessonPage } from "@views/lesson";

export default async function LessonTabPage({
  params,
}: {
  params: Promise<{
    locale: string;
    phase: string;
    week: string;
    lesson: string;
    tab: string;
  }>;
}) {
  const { locale, phase, week, lesson, tab } = await params;
  setRequestLocale(locale);
  const weekNumber = Number(week.replace("week-", ""));

  return (
    <LessonPage
      phase={phase}
      week={weekNumber}
      slug={lesson}
      tab={tab}
    />
  );
}
