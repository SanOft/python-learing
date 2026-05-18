import { RenderMdx } from "@shared/lib/mdx";
import type { LessonSection, TabName } from "@entities/lesson";
import { getTranslations } from "next-intl/server";
import { FileText } from "lucide-react";

interface TabContentProps {
  tab: TabName;
  sections: LessonSection[];
}

export async function TabContent({ tab, sections }: TabContentProps) {
  if (sections.length === 0) {
    return <EmptyTab tab={tab} />;
  }

  return (
    <div className="px-5 py-6 max-w-4xl">
      <div className="prose-lesson">
        {sections.map((section) => (
          <section key={section.number} className="mb-10">
            <header className="mb-3 flex items-baseline gap-3">
              <span className="text-xs font-mono text-muted-foreground">
                §{section.number}
              </span>
              <h2 className="text-xl font-semibold tracking-tight">
                {section.title}
              </h2>
            </header>
            <RenderMdx source={section.content} />
          </section>
        ))}
      </div>
    </div>
  );
}

async function EmptyTab({ tab }: { tab: TabName }) {
  const t = await getTranslations("common");
  return (
    <div className="px-5 py-16 flex flex-col items-center justify-center text-center text-muted-foreground">
      <FileText className="h-8 w-8 mb-3 opacity-60" />
      <p className="text-sm">
        {t("empty")} — bu darsda <span className="font-mono">{tab}</span> tab uchun
        kontent yo'q.
      </p>
    </div>
  );
}
