import Results from "@/app/glyphs/results";
import { authOptions } from "@/lib/auth-option";
import { prisma } from "@/lib/db/prisma";
import { getServerSession } from "next-auth";
import { PageContainer, PageHeader } from "@/components/ui";

interface SearchParams {
  name?: string;
  related?: string;
  term?: string;
}

async function GlyphsHome({ searchParams }: { searchParams: SearchParams }) {
  const { name, related } = searchParams;

  const advancedRoles = ["ADMIN", "ADVANCED_USER"];
  const session = await getServerSession(authOptions);
  const userRole = session?.user?.role;
  const showAll = userRole !== undefined && advancedRoles.includes(userRole);

  const results = await prisma.glyphData.findMany({
    where: {
      name: {
        contains: name,
      },
      related: {
        contains: related,
      },
      publicAccess: showAll ? undefined : true,
    },
    include: {
      creator: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  return (
    <PageContainer size="lg">
      <PageHeader
        title="字形一覧"
        titleEn="Glyphs"
        description="登録されている字形データを検索・閲覧できます"
      />

      {/* @ts-ignore */}
      <Results glyphs={results} />
    </PageContainer>
  );
}

export default GlyphsHome;
