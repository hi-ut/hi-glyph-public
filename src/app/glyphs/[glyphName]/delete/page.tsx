import { authOptions } from "@/lib/auth-option";
import { prisma } from "@/lib/db/prisma";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { GlyphSvg } from "@/components/GlyphSvg";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";

async function glyphDeletePage({ params }: { params: { glyphName: string } }) {
  const glyphName = params.glyphName;
  const glyphData = await prisma.glyphData.findUnique({
    where: {
      name: glyphName,
    },
  });

  const handleDelete = async () => {
    "use server";
    await prisma.glyphData.delete({
      where: {
        name: glyphName,
      },
    });
    revalidatePath(`/glyphs`);
    redirect(`/glyphs`);
  };

  if (!glyphData) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="card bg-base-100 shadow-xl p-8">
          <h2 className="text-xl font-bold text-center mb-4">グリフが見つかりません</h2>
          <p className="text-center text-gray-500 mb-6">
            「{glyphName}」は存在しないか、すでに削除されています。
          </p>
          <Button as={Link} variant="flat" href="/glyphs">
            リストに戻る
          </Button>
        </div>
      </div>
    );
  }

  const session = await getServerSession(authOptions);

  if (!session) {
    redirect(`/glyphs/${glyphName}`);
  }

  if (session?.user?.id !== glyphData.creatorId && session?.user?.role !== "ADMIN") {
    redirect(`/glyphs/${glyphName}`);
  }

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="card bg-base-100 shadow-xl p-8 max-w-md w-full">
        <h2 className="text-xl font-bold text-center mb-6">グリフの削除確認</h2>

        <div className="flex justify-center mb-6">
          <GlyphSvg
            name={glyphName}
            data={glyphData.data}
            width={150}
            height={150}
          />
        </div>

        <div className="text-center mb-6">
          <p className="text-lg font-semibold mb-2">「{glyphName}」</p>
          {glyphData.related && (
            <p className="text-gray-500">関連漢字：{glyphData.related}</p>
          )}
        </div>

        <div className="bg-warning/10 border border-warning rounded-lg p-4 mb-6">
          <p className="text-sm text-center">
            この操作は取り消せません。本当に削除しますか？
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Button as={Link} variant="flat" href={`/glyphs/${glyphName}`}>
            キャンセル
          </Button>
          <form action={handleDelete}>
            <Button type="submit" color="danger">
              削除する
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default glyphDeletePage;
