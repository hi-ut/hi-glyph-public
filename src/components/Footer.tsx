import React from "react";
import { Link } from "@nextui-org/link";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-slate-900 font-bold text-sm">字</span>
              </div>
              <span className="font-bold text-lg text-white">Hi Glyph</span>
            </div>
            <p className="text-sm">
              漢字字形の作成・管理プラットフォーム
            </p>
            <p className="text-xs mt-1 text-slate-500">
              Chinese Character Glyph Platform
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">リンク</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/glyphs" className="text-slate-400 hover:text-white transition-colors">
                  字形一覧
                </Link>
              </li>
              <li>
                <Link href="/characters" className="text-slate-400 hover:text-white transition-colors">
                  関連漢字
                </Link>
              </li>
              <li>
                <Link href="/glyphs/add" className="text-slate-400 hover:text-white transition-colors">
                  新規作成
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-semibold text-white mb-4">アカウント</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/auth/login" className="text-slate-400 hover:text-white transition-colors">
                  ログイン
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="text-slate-400 hover:text-white transition-colors">
                  新規登録
                </Link>
              </li>
            </ul>
          </div>

          {/* Developers */}
          <div>
            <h4 className="font-semibold text-white mb-4">開発者向け</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/api-docs" className="text-slate-400 hover:text-white transition-colors">
                  API ドキュメント
                </Link>
              </li>
              <li>
                <Link href="/api/openapi.json" className="text-slate-400 hover:text-white transition-colors">
                  OpenAPI (JSON)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>© {currentYear} Hi Glyph. All rights reserved.</p>
          <p className="text-xs text-slate-500 mt-1">Created by Guanwei Liu and Satoru Nakamura</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
