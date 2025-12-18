"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

function CharacterTable({
  tableData,
}: {
  tableData: {
    related: string | null;
    _count: {
      related: number;
    };
  }[];
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
        <p className="text-slate-500">読み込み中...</p>
      </div>
    );
  }

  if (tableData.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-slate-400">字</span>
        </div>
        <p className="text-slate-500">関連漢字がありません</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* ヘッダー */}
      <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
        <div className="grid grid-cols-2 gap-4">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            漢字 <span className="text-slate-400">Character</span>
          </span>
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            グリフ数 <span className="text-slate-400">Glyphs</span>
          </span>
        </div>
      </div>

      {/* データ行 */}
      <div className="divide-y divide-slate-100">
        {tableData.map((char) => (
          <Link
            key={char.related}
            href={`/glyphs?related=${char.related}`}
            className="grid grid-cols-2 gap-4 px-6 py-4 hover:bg-slate-50 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <span className="text-xl font-bold text-slate-700 group-hover:text-blue-700">
                  {char.related || "?"}
                </span>
              </div>
              <span className="text-slate-600 text-sm">
                {char.related ? `U+${char.related.charCodeAt(0).toString(16).toUpperCase()}` : "不明"}
              </span>
            </div>
            <div className="flex items-center">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                {char._count.related}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CharacterTable;
