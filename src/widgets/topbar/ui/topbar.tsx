import { getTranslations } from "next-intl/server";
import { Link } from "@shared/lib/i18n";
import { routes } from "@shared/config";
import { Flame, Sparkles } from "lucide-react";

interface TopbarProps {
  breadcrumb?: { label: string; href?: string }[];
  streak?: number;
}

export async function Topbar({ breadcrumb = [], streak }: TopbarProps) {
  const t = await getTranslations("app");

  return (
    <header className="h-14 border-b border-border/60 bg-background/80 backdrop-blur sticky top-0 z-30">
      <div className="h-full px-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={routes.home()}
            className="flex items-center gap-2 font-semibold tracking-tight"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span>{t("title")}</span>
          </Link>
          {breadcrumb.length > 0 && (
            <>
              <span className="text-muted-foreground">/</span>
              <nav className="flex items-center gap-2 text-sm text-muted-foreground min-w-0 overflow-hidden">
                {breadcrumb.map((item, idx) => (
                  <span key={`${item.label}-${idx}`} className="flex items-center gap-2 min-w-0">
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="hover:text-foreground transition-colors truncate"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="truncate text-foreground/90">{item.label}</span>
                    )}
                    {idx < breadcrumb.length - 1 && (
                      <span className="text-muted-foreground/60">/</span>
                    )}
                  </span>
                ))}
              </nav>
            </>
          )}
        </div>
        <div className="flex items-center gap-3 text-sm">
          {typeof streak === "number" && (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-card border border-border/60"
              aria-label={`Streak: ${streak}`}
            >
              <Flame className="h-3.5 w-3.5 text-orange-400" />
              <span className="font-medium">{streak}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
