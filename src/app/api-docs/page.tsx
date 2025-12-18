import dynamic from "next/dynamic";
import { PageContainer, PageHeader } from "@/components/ui";

const SwaggerUI = dynamic(() => import("./swagger-ui"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-20">
      <div className="text-slate-500">API ドキュメントを読み込み中...</div>
    </div>
  ),
});

export const metadata = {
  title: "API ドキュメント | Hi Glyph",
  description: "Hi Glyph API のドキュメント",
};

export default function ApiDocsPage() {
  return (
    <PageContainer size="lg">
      <PageHeader
        title="API ドキュメント"
        titleEn="API Documentation"
        description="Hi Glyph の REST API リファレンス"
      />

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <SwaggerUI />
      </div>
    </PageContainer>
  );
}
