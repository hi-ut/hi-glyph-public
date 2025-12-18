"use client";

import KageEditorIframe from "@/components/KageEditorIframe";
import { ReactNode } from "react";

interface GlyphEditorLayoutProps {
  formSection: ReactNode;
  name: string;
  data: string;
  onEditorSubmit: (data: string) => void;
  formIcon?: string;
  formTitle?: string;
  formTitleEn?: string;
}

export default function GlyphEditorLayout({
  formSection,
  name,
  data,
  onEditorSubmit,
  formIcon = "編",
  formTitle = "字形情報",
  formTitleEn = "Glyph Information",
}: GlyphEditorLayoutProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Form Section */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">{formIcon}</span>
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">{formTitle}</h2>
                <p className="text-xs text-slate-500">{formTitleEn}</p>
              </div>
            </div>
          </div>
          {formSection}
        </div>
      </div>

      {/* Editor Section */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">描</span>
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">KAGEエディタ</h2>
                <p className="text-xs text-slate-500">KAGE Editor</p>
              </div>
            </div>
          </div>
          <div className="p-4">
            <KageEditorIframe
              name={name}
              data={data}
              onSubmit={onEditorSubmit}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
