import { redirect } from "next/navigation";
import { routes } from "@shared/config";

export default async function LessonIndexPage({
  params,
}: {
  params: Promise<{ locale: string; phase: string; week: string; lesson: string }>;
}) {
  const { locale, phase, week, lesson } = await params;
  const weekNumber = Number(week.replace("week-", ""));
  redirect(`/${locale}${routes.lesson(phase, weekNumber, lesson, "mavzu")}`);
}
