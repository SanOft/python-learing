import { setRequestLocale } from "next-intl/server";
import { Topbar } from "@widgets/topbar";
import { SidebarTree } from "@widgets/sidebar-tree";
import { DashboardPage } from "@views/dashboard";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Topbar />
      <div className="flex flex-1 min-h-0">
        <SidebarTree />
        <main className="flex-1 overflow-y-auto">
          <DashboardPage />
        </main>
      </div>
    </>
  );
}
