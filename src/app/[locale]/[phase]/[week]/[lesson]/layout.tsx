import { setRequestLocale } from "next-intl/server";
import { Topbar } from "@widgets/topbar";
import { SidebarTree } from "@widgets/sidebar-tree";

export default async function CurriculumLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; phase: string; week: string; lesson: string }>;
}) {
  const { locale, phase, week, lesson } = await params;
  setRequestLocale(locale);
  const weekNumber = Number(week.replace("week-", ""));

  return (
    <>
      <Topbar
        breadcrumb={[
          { label: phase },
          { label: `Week ${weekNumber.toString().padStart(2, "0")}` },
        ]}
      />
      <div className="flex flex-1 min-h-0">
        <SidebarTree
          activePhase={phase}
          activeWeek={Number.isFinite(weekNumber) ? weekNumber : undefined}
          activeLessonSlug={lesson}
        />
        <main className="flex-1 flex flex-col min-w-0">{children}</main>
      </div>
    </>
  );
}
