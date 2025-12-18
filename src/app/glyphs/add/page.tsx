"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import AddGlyphForm from "./form";
import { useSession } from "next-auth/react";
import GlyphEditorLayout from "@/components/GlyphEditorLayout";
import { PageContainer, PageHeader } from "@/components/ui";
import Link from "next/link";

function GlyphAddPage() {
  const searchParams = useSearchParams();
  const name = searchParams?.get("name") as string;
  const related = searchParams?.get("related") as string;
  const [data, setData] = useState(searchParams?.get("data") as string);

  const { status } = useSession();

  if (status === "unauthenticated") {
    return (
      <PageContainer size="sm">
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl text-slate-400">🔒</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            ログインが必要です
          </h2>
          <p className="text-slate-500 mb-2">Please sign in</p>
          <p className="text-sm text-slate-400 mb-8">
            字形を作成するにはログインしてください。
          </p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer size="full">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
        <Link href="/glyphs" className="hover:text-slate-700 transition-colors">
          字形一覧
        </Link>
        <span>/</span>
        <span className="text-slate-900">新規作成</span>
      </div>

      <PageHeader
        title="字形を作成"
        titleEn="Create Glyph"
        description="新しい字形データを作成します"
      />

      <GlyphEditorLayout
        formSection={
          <AddGlyphForm type="create" name={name} related={related} data={data} />
        }
        name={name || ""}
        data={data || ""}
        onEditorSubmit={setData}
        formIcon="新"
      />
    </PageContainer>
  );
}

export default GlyphAddPage;
