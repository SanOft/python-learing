import { getTranslations } from "next-intl/server";
import { Badge } from "@shared/ui";
import { Clock, Target } from "lucide-react";
import type { LessonFrontmatter } from "@entities/lesson";

interface LessonHeaderProps {
  frontmatter: LessonFrontmatter;
}

export async function LessonHeader({ frontmatter }: LessonHeaderProps) {
  const t = await getTranslations("lesson");
  const total =
    frontmatter.tasks.bronze.length +
    frontmatter.tasks.silver.length +
    frontmatter.tasks.gold.length;

  return (
    <div className="px-5 pt-5 pb-3 border-b border-border/60">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
            Day {frontmatter.day} · Week {frontmatter.week}
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {frontmatter.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground flex items-start gap-1.5">
            <Target className="h-3.5 w-3.5 mt-0.5 shrink-0" />
            <span>{frontmatter.goal}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {t("duration", { minutes: frontmatter.durationMinutes })}
          </Badge>
          {frontmatter.tasks.bronze.length > 0 && (
            <Badge variant="bronze">
              {frontmatter.tasks.bronze.length} Bronze
            </Badge>
          )}
          {frontmatter.tasks.silver.length > 0 && (
            <Badge variant="silver">
              {frontmatter.tasks.silver.length} Silver
            </Badge>
          )}
          {frontmatter.tasks.gold.length > 0 && (
            <Badge variant="gold">{frontmatter.tasks.gold.length} Gold</Badge>
          )}
          {frontmatter.quizCount > 0 && (
            <Badge variant="secondary">{frontmatter.quizCount} quiz</Badge>
          )}
          {total === 0 && frontmatter.quizCount === 0 && (
            <Badge variant="secondary">Mini-project / Review</Badge>
          )}
        </div>
      </div>
      {frontmatter.topics.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {frontmatter.topics.map((topic) => (
            <span
              key={topic}
              className="inline-flex items-center text-[11px] font-mono text-muted-foreground bg-muted/40 px-2 py-0.5 rounded"
            >
              {topic}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
