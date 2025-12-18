import { GlyphSvg } from "@/components/GlyphSvg";
import { prisma } from "@/lib/db/prisma";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-option";
import { PageContainer, SectionCard, InfoRow } from "@/components/ui";

async function GlyphItemPage({ params }: { params: { glyphName: string } }) {
  const glyphName = decodeURIComponent(params.glyphName);
  const advancedRoles = ["ADMIN", "ADVANCED_USER"];
  const session = await getServerSession(authOptions);
  const userRole = session?.user?.role;
  const userId = session?.user?.id;
  const canAccess = userRole !== undefined && advancedRoles.includes(userRole);

  const glyphData = await prisma.glyphData.findUnique({
    where: {
      name: glyphName,
      publicAccess: canAccess ? undefined : true,
    },
    include: {
      creator: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  if (!glyphData) {
    return (
      <PageContainer size="sm">
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl text-slate-400">?</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            字形が見つかりません
          </h2>
          <p className="text-slate-500 mb-2">Glyph not found</p>
          <p className="text-sm text-slate-400 mb-8">
            「{glyphName}」は存在しないか、アクセス権限がありません。
          </p>
          <div className="flex gap-3 justify-center">
            <Button as={Link} variant="flat" href="/glyphs">
              一覧に戻る
            </Button>
            <Button
              as={Link}
              color="primary"
              href={`/glyphs/add?name=${encodeURIComponent(glyphName)}`}
            >
              この名前で作成
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  const isOwner = userId === glyphData.creatorId;
  const canEdit = isOwner || userRole === "ADMIN";

  return (
    <PageContainer size="md">
      {/* Back link */}
      <div className="mb-6">
        <Button as={Link} href="/glyphs" variant="light" size="sm">
          ← 字形一覧に戻る
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Glyph Preview */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
            <div className="bg-slate-50 rounded-xl p-8 flex items-center justify-center mb-4">
              <GlyphSvg
                name={glyphName}
                data={glyphData.data}
                width={180}
                height={180}
              />
            </div>
            <div className="text-center">
              <h1 className="text-xl font-bold text-slate-900 mb-1">
                {glyphName}
              </h1>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  glyphData.publicAccess
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {glyphData.publicAccess ? "公開" : "非公開"}
              </span>
            </div>
          </div>
        </div>

        {/* Glyph Details */}
        <div className="lg:col-span-2 space-y-6">
          <SectionCard
            title="字形情報"
            titleEn="Glyph Information"
            icon={<span className="text-sm font-bold">情</span>}
          >
            <div className="divide-y divide-slate-100">
              <InfoRow
                label="字形名"
                labelEn="Name"
                value={
                  <span className="font-mono text-slate-900">{glyphName}</span>
                }
              />
              <InfoRow
                label="関連漢字"
                labelEn="Related"
                value={
                  glyphData.related ? (
                    <span className="text-2xl">{glyphData.related}</span>
                  ) : (
                    <span className="text-slate-400">未設定</span>
                  )
                }
              />
              <InfoRow
                label="公開状態"
                labelEn="Status"
                value={
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      glyphData.publicAccess
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {glyphData.publicAccess ? "公開" : "非公開"}
                  </span>
                }
              />
              <InfoRow
                label="作成者"
                labelEn="Creator"
                value={
                  <div>
                    <p className="text-slate-900">
                      {glyphData.creator?.name || "不明"}
                    </p>
                    {glyphData.creator?.email && (
                      <p className="text-xs text-slate-400">
                        {glyphData.creator.email}
                      </p>
                    )}
                  </div>
                }
              />
              <InfoRow
                label="作成日"
                labelEn="Created"
                value={
                  <span className="text-slate-600">
                    {glyphData.createdAt.toLocaleDateString("ja-JP")}
                  </span>
                }
              />
            </div>
          </SectionCard>

          {/* Actions */}
          {canEdit && (
            <SectionCard
              title="操作"
              titleEn="Actions"
              icon={<span className="text-sm font-bold">操</span>}
            >
              <div className="flex flex-wrap gap-3">
                <Button
                  as={Link}
                  href={`/glyphs/${encodeURIComponent(glyphName)}/edit`}
                  color="primary"
                >
                  編集する
                </Button>
                <Button
                  as={Link}
                  href={`/glyphs/${encodeURIComponent(glyphName)}/delete`}
                  color="danger"
                  variant="flat"
                >
                  削除する
                </Button>
              </div>
              {!isOwner && userRole === "ADMIN" && (
                <p className="text-xs text-slate-400 mt-3">
                  管理者権限で編集可能です
                </p>
              )}
            </SectionCard>
          )}

          {/* KAGE Data (collapsible) */}
          <SectionCard
            title="KAGEデータ"
            titleEn="KAGE Data"
            icon={<span className="text-sm font-bold">K</span>}
          >
            <pre className="bg-slate-50 rounded-lg p-4 text-xs font-mono text-slate-700 overflow-x-auto whitespace-pre-wrap break-all">
              {glyphData.data || "データなし"}
            </pre>
          </SectionCard>
        </div>
      </div>
    </PageContainer>
  );
}

export default GlyphItemPage;
