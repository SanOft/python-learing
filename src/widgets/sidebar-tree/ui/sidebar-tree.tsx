import { getAllPhases, getLessonSummariesForWeek, getWeek } from "@entities/lesson/server";
import { routes } from "@shared/config";
import { Link } from "@shared/lib/i18n";
import { cn } from "@shared/lib/utils";
import { ScrollArea } from "@shared/ui";
import { getTranslations } from "next-intl/server";

interface SidebarTreeProps {
  activePhase?: string;
  activeWeek?: number;
  activeLessonSlug?: string;
}

export async function SidebarTree({
  activePhase,
  activeWeek,
  activeLessonSlug,
}: SidebarTreeProps) {
  const phases = await getAllPhases();
  const t = await getTranslations("nav");
  const phaseLabel = await getTranslations("phases");

  return (
    <aside className="w-72 shrink-0 border-r border-border/60 bg-card/30">
      <ScrollArea className="h-[calc(100vh-3.5rem)]">
        <div className="px-4 py-5">
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
            {t("darslar")}
          </div>
          <nav className="flex flex-col gap-4">
            {phases.map((phase) => (
              <PhaseGroup
                key={phase.slug}
                phaseSlug={phase.slug}
                phaseTitle={
                  phaseLabel.has(phase.slug) ? phaseLabel(phase.slug) : phase.title
                }
                weekOrder={phase.weekOrder}
                isActive={activePhase === phase.slug}
                activeWeek={activeWeek}
                activeLessonSlug={activeLessonSlug}
              />
            ))}
          </nav>
        </div>
      </ScrollArea>
    </aside>
  );
}

interface PhaseGroupProps {
  phaseSlug: string;
  phaseTitle: string;
  weekOrder: string[];
  isActive: boolean;
  activeWeek?: number;
  activeLessonSlug?: string;
}

async function PhaseGroup({
  phaseSlug,
  phaseTitle,
  weekOrder,
  isActive,
  activeWeek,
  activeLessonSlug,
}: PhaseGroupProps) {
  return (
    <div>
      <div
        className={cn(
          "text-sm font-semibold mb-2",
          isActive ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {phaseTitle}
      </div>
      <div className="flex flex-col gap-3 ml-1">
        {weekOrder.map(async (weekKey) => {
          const weekNumber = Number(weekKey.replace("week-", ""));
          const isWeekActive = isActive && activeWeek === weekNumber;
          return (
            <WeekGroup
              key={weekKey}
              phaseSlug={phaseSlug}
              weekNumber={weekNumber}
              isActive={isWeekActive}
              activeLessonSlug={isWeekActive ? activeLessonSlug : undefined}
            />
          );
        })}
      </div>
    </div>
  );
}

interface WeekGroupProps {
  phaseSlug: string;
  weekNumber: number;
  isActive: boolean;
  activeLessonSlug?: string;
}

async function WeekGroup({
  phaseSlug,
  weekNumber,
  isActive,
  activeLessonSlug,
}: WeekGroupProps) {
  const [weekMeta, lessons] = await Promise.all([
    safeGetWeek(phaseSlug, weekNumber),
    safeGetLessons(phaseSlug, weekNumber),
  ]);

  if (!weekMeta || lessons.length === 0) {
    return null;
  }

  return (
    <div>
      <Link
        href={routes.week(phaseSlug, weekNumber)}
        className={cn(
          "block text-xs uppercase tracking-wide mb-1.5 hover:text-foreground transition-colors",
          isActive ? "text-foreground" : "text-muted-foreground",
        )}
      >
        Week {weekNumber.toString().padStart(2, "0")} — {weekMeta.title}
      </Link>
      <ul className="flex flex-col gap-0.5">
        {lessons.map((lesson) => {
          const active = lesson.slug === activeLessonSlug;
          return (
            <li key={lesson.slug}>
              <Link
                href={routes.lesson(phaseSlug, weekNumber, lesson.slug)}
                className={cn(
                  "flex items-start gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent/50 transition-colors group",
                  active && "bg-accent text-foreground",
                )}
              >
                <StatusIcon status={active ? "in_progress" : "not_started"} />
                <div className="flex flex-col leading-tight">
                  <span
                    className={cn(
                      "text-sm",
                      active ? "text-foreground font-medium" : "text-foreground/80",
                    )}
                  >
                    {lesson.title}
                  </span>
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    Day {lesson.day}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

async function safeGetWeek(phase: string, week: number) {
  try {
    return await getWeek(phase, week);
  } catch {
    return null;
  }
}

async function safeGetLessons(phase: string, week: number) {
  try {
    return await getLessonSummariesForWeek(phase, week);
  } catch {
    return [];
  }
}

function StatusIcon({
  status,
}: {
  status: "not_started" | "in_progress" | "completed";
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "mt-1 inline-flex h-3 w-3 shrink-0 rounded-full border-2",
        status === "not_started" && "border-border bg-transparent",
        status === "in_progress" && "border-primary bg-primary/30",
        status === "completed" && "border-emerald-500 bg-emerald-500",
      )}
    />
  );
}
