import { prisma } from "@/lib/db/prisma";
import { getTranslations } from "next-intl/server";
import TsvButton from "./TsvButton";
import CsvButton from "./CsvButton";

async function GlyphsExportPage() {
  const t = await getTranslations("admin.glyphs.export");
  const tCommon = await getTranslations("common");

  const allData = await prisma.glyphData.findMany();
  const recordCount = allData.length;

  const exportFormats = [
    {
      name: t("tsv"),
      description: t("tsvDescription"),
      component: <TsvButton label={t("downloadTsv")} data={allData} className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors" />,
      available: true,
    },
    {
      name: t("csv"),
      description: t("csvDescription"),
      component: <CsvButton label={t("downloadCsv")} data={allData} className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors" />,
      available: true,
    },
    {
      name: t("excel"),
      description: t("excelDescription"),
      component: null,
      available: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t("title")}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {t("description")}
        </p>
      </div>

      {/* Info Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
            <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t("recordsToExport")}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{recordCount.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {exportFormats.map((format) => (
          <div
            key={format.name}
            className={`bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 ${
              !format.available ? "opacity-60" : ""
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {format.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {format.description}
                </p>
              </div>
              {!format.available && (
                <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 rounded">
                  {tCommon("comingSoon")}
                </span>
              )}
            </div>
            {format.available ? (
              format.component
            ) : (
              <button
                disabled
                className="w-full py-2.5 px-4 bg-gray-100 dark:bg-gray-700 text-gray-400 rounded-lg font-medium cursor-not-allowed"
              >
                {t("notAvailable")}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default GlyphsExportPage;
