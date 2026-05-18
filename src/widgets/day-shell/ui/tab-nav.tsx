import { getTranslations } from "next-intl/server";
import { Link } from "@shared/lib/i18n";
import { routes } from "@shared/config";
import { cn } from "@shared/lib/utils";
import { TAB_NAMES, type TabName } from "@entities/lesson";

interface TabNavProps {
  phase: string;
  week: number;
  slug: string;
  activeTab: TabName;
  counts: Record<TabName, number>;
}

const tabKey: Record<TabName, string> = {
  mavzu: "mavzu",
  amaliyot: "amaliyot",
  quizlar: "quizlar",
  interview: "interview",
  "real-life": "realLife",
  progress: "progress",
};

export async function TabNav({
  phase,
  week,
  slug,
  activeTab,
  counts,
}: TabNavProps) {
  const t = await getTranslations("tabs");

  return (
    <nav className="border-b border-border/60 px-5">
      <ul className="flex items-stretch gap-1 -mb-px overflow-x-auto">
        {TAB_NAMES.map((tab) => {
          const isActive = tab === activeTab;
          const hasContent = counts[tab] > 0;
          return (
            <li key={tab}>
              <Link
                href={routes.lesson(phase, week, slug, tab)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors",
                  isActive
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
                  !hasContent && !isActive && "opacity-50",
                )}
              >
                {t(tabKey[tab])}
                {hasContent && (
                  <span
                    className={cn(
                      "text-[10px] rounded-full px-1.5 py-0.5 font-mono",
                      isActive
                        ? "bg-primary/15 text-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {counts[tab]}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
