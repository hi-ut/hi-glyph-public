import { authOptions } from "@/lib/auth-option";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/db/prisma";
import { PageContainer, PageHeader, SectionCard } from "@/components/ui";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";

async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  const userGlyphCount = userId
    ? await prisma.glyphData.count({
        where: { creatorId: userId },
      })
    : 0;

  const recentGlyphs = userId
    ? await prisma.glyphData.findMany({
        where: { creatorId: userId },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          name: true,
          related: true,
          publicAccess: true,
          createdAt: true,
        },
      })
    : [];

  return (
    <PageContainer size="md">
      <PageHeader
        title={`ようこそ、${session?.user?.name || "ゲスト"}さん`}
        titleEn="Dashboard"
        description="あなたの活動状況を確認できます"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <p className="text-blue-100 text-sm mb-1">作成した字形</p>
          <p className="text-3xl font-bold">{userGlyphCount}</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white">
          <p className="text-emerald-100 text-sm mb-1">公開中</p>
          <p className="text-3xl font-bold">
            {recentGlyphs.filter((g) => g.publicAccess).length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl p-6 text-white">
          <p className="text-slate-300 text-sm mb-1">非公開</p>
          <p className="text-3xl font-bold">
            {recentGlyphs.filter((g) => !g.publicAccess).length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard
          title="最近の字形"
          titleEn="Recent Glyphs"
          icon={<span className="text-sm font-bold">字</span>}
        >
          {recentGlyphs.length > 0 ? (
            <div className="space-y-3">
              {recentGlyphs.map((glyph) => (
                <Link
                  key={glyph.name}
                  href={`/glyphs/${glyph.name}`}
                  className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <div>
                    <p className="font-medium text-slate-900">{glyph.name}</p>
                    {glyph.related && (
                      <p className="text-sm text-slate-500">
                        関連: {glyph.related}
                      </p>
                    )}
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      glyph.publicAccess
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {glyph.publicAccess ? "公開" : "非公開"}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-slate-500 mb-4">まだ字形がありません</p>
              <Button as={Link} href="/glyphs/add" color="primary" size="sm">
                最初の字形を作成
              </Button>
            </div>
          )}
        </SectionCard>

        <SectionCard
          title="クイックアクション"
          titleEn="Quick Actions"
          icon={<span className="text-sm font-bold">速</span>}
        >
          <div className="space-y-3">
            <Button
              as={Link}
              href="/glyphs/add"
              color="primary"
              variant="flat"
              className="w-full justify-start"
              startContent={<span>+</span>}
            >
              新しい字形を作成
            </Button>
            <Button
              as={Link}
              href="/glyphs"
              variant="flat"
              className="w-full justify-start"
              startContent={<span>📋</span>}
            >
              字形一覧を見る
            </Button>
            <Button
              as={Link}
              href="/user/profile"
              variant="flat"
              className="w-full justify-start"
              startContent={<span>👤</span>}
            >
              プロフィール設定
            </Button>
          </div>
        </SectionCard>
      </div>
    </PageContainer>
  );
}

export default DashboardPage;
