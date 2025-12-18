import { authOptions } from "@/lib/auth-option";
import { prisma } from "@/lib/db/prisma";
import { getServerSession } from "next-auth";
import dynamic from "next/dynamic";
import { redirect } from "next/navigation";
import Link from "next/link";
import { PageContainer, PageHeader } from "@/components/ui";

const EditorComp = dynamic(() => import("./EditorComp"), { ssr: false });

async function glyphModifyPage({ params }: { params: { glyphName: string } }) {
  const glyphName = params.glyphName;

  const glyphData = await prisma.glyphData.findUnique({
    where: {
      name: glyphName,
    },
  });

  if (!glyphData) {
    redirect(`/glyphs/${glyphName}/create`);
  }

  const session = await getServerSession(authOptions);

  if (!session) {
    redirect(`/glyphs/${glyphName}`);
  }

  if (session?.user?.id !== glyphData.creatorId && session?.user?.role !== "ADMIN") {
    redirect(`/glyphs/${glyphName}`);
  }

  return (
    <PageContainer size="full">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
        <Link href="/glyphs" className="hover:text-slate-700 transition-colors">
          字形一覧
        </Link>
        <span>/</span>
        <Link href={`/glyphs/${glyphName}`} className="hover:text-slate-700 transition-colors">
          {glyphName}
        </Link>
        <span>/</span>
        <span className="text-slate-900">編集</span>
      </div>

      <PageHeader
        title="字形を編集"
        titleEn="Edit Glyph"
        description={`${glyphName} の字形データを編集します`}
      />

      <EditorComp
        name={glyphData.name as string}
        related={glyphData.related as string}
        data={glyphData.data as string}
        publicAccess={glyphData.publicAccess}
      />
    </PageContainer>
  );
}

export default glyphModifyPage;
