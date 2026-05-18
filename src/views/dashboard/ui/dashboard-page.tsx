import { getAllPhases, getLessonSummariesForWeek } from "@entities/lesson/server";
import { Link } from "@shared/lib/i18n";
import { routes } from "@shared/config";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@shared/ui";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Flame, Sparkles, Target } from "lucide-react";

export async function DashboardPage() {
  const t = await getTranslations("app");
  const phaseLabel = await getTranslations("phases");
  const phases = await getAllPhases();

  const firstPhase = phases[0];
  if (!firstPhase) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">No phases configured.</p>
      </div>
    );
  }

  const firstWeekKey = firstPhase.weekOrder[0];
  if (!firstWeekKey) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">No weeks configured for {firstPhase.title}.</p>
      </div>
    );
  }
  const firstWeek = Number(firstWeekKey.replace("week-", ""));
  const lessons = await getLessonSummariesForWeek(firstPhase.slug, firstWeek);
  const nextLesson = lessons[0];

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      <header className="mb-10">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>{t("subtitle")}</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      </header>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-orange-400" />
              Streak
            </CardDescription>
            <CardTitle className="text-3xl font-mono">0</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Birinchi darsni yakunlang
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5" />
              {phaseLabel(firstPhase.slug)}
            </CardDescription>
            <CardTitle className="text-3xl font-mono">
              0 / {lessons.length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Week {firstWeek}: {lessons.length} dars
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Total phases</CardDescription>
            <CardTitle className="text-3xl font-mono">{phases.length}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {firstPhase.estimatedHours}+ soat content
          </CardContent>
        </Card>
      </div>

      {nextLesson && (
        <Link
          href={routes.lesson(firstPhase.slug, firstWeek, nextLesson.slug)}
          className="group block"
        >
          <Card className="hover:border-primary transition-colors">
            <CardHeader>
              <CardDescription>Davom etish</CardDescription>
              <CardTitle className="text-xl flex items-center justify-between gap-4">
                <span>{nextLesson.title}</span>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Day {nextLesson.day} · {nextLesson.durationMinutes} daqiqa
            </CardContent>
          </Card>
        </Link>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">Week {firstWeek} darslari</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {lessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={routes.lesson(firstPhase.slug, firstWeek, lesson.slug)}
              className="group flex items-center gap-3 rounded-md border border-border/60 px-4 py-3 hover:bg-accent/40 transition-colors"
            >
              <span className="text-xs font-mono text-muted-foreground w-6">
                D{lesson.day}
              </span>
              <span className="flex-1 text-sm group-hover:text-foreground">
                {lesson.title}
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
