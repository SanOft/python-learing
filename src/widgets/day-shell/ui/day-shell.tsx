import type { Lesson, TabName } from "@entities/lesson";
import { TAB_NAMES } from "@entities/lesson";
import { LessonHeader } from "./lesson-header";
import { TabNav } from "./tab-nav";
import { TabContent } from "./tab-content";

interface DayShellProps {
  phase: string;
  week: number;
  lesson: Lesson;
  activeTab: TabName;
}

export function DayShell({ phase, week, lesson, activeTab }: DayShellProps) {
  const counts = Object.fromEntries(
    TAB_NAMES.map((tab) => [tab, lesson.sectionsByTab[tab].length] as const),
  ) as Record<TabName, number>;

  const sections = lesson.sectionsByTab[activeTab];

  return (
    <div className="flex flex-col flex-1 min-w-0">
      <LessonHeader frontmatter={lesson.frontmatter} />
      <TabNav
        phase={phase}
        week={week}
        slug={lesson.frontmatter.slug}
        activeTab={activeTab}
        counts={counts}
      />
      <div className="flex-1 overflow-y-auto">
        <TabContent tab={activeTab} sections={sections} />
      </div>
    </div>
  );
}
