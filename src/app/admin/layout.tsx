import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import AdminPanelNavi from "./admin-panel-navi";

export const metadata: Metadata = {
  title: "Admin - Hi Glyph",
  description: "Hi Glyph Administration Panel",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("admin");

  const items = [
    { key: "", label: t("nav.dashboard"), icon: "home" },
    { key: "glyphs", label: t("nav.glyphs"), icon: "grid" },
    { key: "users", label: t("nav.users"), icon: "users" },
    { key: "site", label: t("nav.settings"), icon: "settings" },
  ];

  return (
    <div className="flex flex-col sm:flex-row min-h-[calc(100vh-200px)]">
      {/* Sidebar */}
      <aside className="hidden sm:block w-64 shrink-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-4 sticky top-20">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t("title")}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t("subtitle")}</p>
          </div>
          <AdminPanelNavi items={items} />
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div className="sm:hidden w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-2">
        <AdminPanelNavi items={items} horizontal />
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
