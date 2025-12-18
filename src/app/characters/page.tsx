import { prisma } from "@/lib/db/prisma";
import CharacterTable from "./CharacterTable";
import { PageContainer, PageHeader } from "@/components/ui";

export default async function CharactersHome() {
  const allRelated = await prisma.glyphData.groupBy({
    by: ["related"],
    _count: {
      related: true,
    },
  });

  const totalCharacters = allRelated.length;
  const totalGlyphs = allRelated.reduce((sum, item) => sum + item._count.related, 0);

  return (
    <PageContainer size="md">
      <PageHeader
        title="関連漢字一覧"
        titleEn="Related Characters"
        description="グリフに関連付けられた漢字の一覧です"
      />

      {/* 統計カード */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <p className="text-blue-100 text-sm mb-1">漢字数 <span className="text-blue-200 text-xs">Characters</span></p>
          <p className="text-3xl font-bold">{totalCharacters}</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white">
          <p className="text-emerald-100 text-sm mb-1">グリフ総数 <span className="text-emerald-200 text-xs">Total Glyphs</span></p>
          <p className="text-3xl font-bold">{totalGlyphs}</p>
        </div>
      </div>

      <CharacterTable tableData={allRelated} />
    </PageContainer>
  );
}