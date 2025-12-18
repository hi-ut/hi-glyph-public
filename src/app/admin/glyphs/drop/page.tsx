import { prisma } from "@/lib/db/prisma";
import Link from "next/link";

async function GlyphsDropPage() {
  const glyphDataCount = await prisma.glyphData.count();

  async function action() {
    "use server";
    try {
      await prisma.glyphData.deleteMany();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Drop All Glyphs
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Permanently delete all glyph data from the database
        </p>
      </div>

      {/* Warning Card */}
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg shrink-0">
            <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-red-800 dark:text-red-200 text-lg">
              Danger Zone
            </h3>
            <p className="text-red-700 dark:text-red-300 mt-1">
              This action will permanently delete all <strong>{glyphDataCount.toLocaleString()}</strong> glyph records from the database. This action cannot be undone.
            </p>
          </div>
        </div>
      </div>

      {/* Confirmation */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          Are you sure you want to proceed?
        </h3>
        <div className="flex gap-3">
          <form action={action}>
            <button
              type="submit"
              className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Yes, Delete All
            </button>
          </form>
          <Link
            href="/admin/glyphs"
            className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}

export default GlyphsDropPage;
