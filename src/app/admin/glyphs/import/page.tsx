import { UploadForm } from "./upload-form";
import path from "path";
import { readdir } from "fs/promises";
import { cwd } from "process";
import { statSync } from "fs";
import Link from "next/link";

async function getUploadedFiles() {
  const directoryPath = path.join(cwd(), "/public/uploads/imports");
  const fileNames: { name: string; date: string }[] = [];
  try {
    const files = await readdir(directoryPath, { withFileTypes: true });
    files.forEach(function (file) {
      const filePath = path.join(directoryPath, file.name);
      fileNames.push({
        name: file.name,
        date: statSync(filePath).mtime.toLocaleDateString(),
      });
    });
  } catch (err) {
    console.log("Unable to scan directory: " + err);
  }
  return fileNames;
}

async function GlyphImportPage() {
  const files = await getUploadedFiles();
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Import Glyphs
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Upload glyph data from TSV files
        </p>
      </div>

      {/* Upload Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Upload TSV File
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Select a TSV file containing glyph data to import
            </p>
          </div>
        </div>

        {/* Warning */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mb-4">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="text-sm text-amber-700 dark:text-amber-300">
              Only works on self-hosted servers. May not work with Vercel or Netlify.
            </span>
          </div>
        </div>

        <UploadForm />
      </div>

      {/* Uploaded Files Section */}
      {files.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Uploaded Files
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Previously uploaded files available for import
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    File Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Upload Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {files.map((file) => (
                  <tr key={file.name} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-6 py-4">
                      <Link
                        href={`/admin/glyphs/import/${file.name}`}
                        className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                      >
                        {file.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                      {file.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {files.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700 text-center">
          <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg w-fit mx-auto mb-4">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400">No files uploaded yet</p>
        </div>
      )}
    </div>
  );
}

export default GlyphImportPage;
