import { authOptions } from "@/lib/auth-option";
import { getServerSession } from "next-auth";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";
import { PageContainer, PageHeader, SectionCard, InfoRow } from "@/components/ui";

export default async function UserProfilePage() {
  const session = await getServerSession(authOptions);

  const getRoleBadge = (role: string) => {
    const roleConfig: Record<string, { label: string; color: string }> = {
      ADMIN: { label: "管理者", color: "bg-red-100 text-red-700" },
      ADVANCED_USER: { label: "上級ユーザー", color: "bg-blue-100 text-blue-700" },
      USER: { label: "一般ユーザー", color: "bg-slate-100 text-slate-700" },
    };
    const config = roleConfig[role] || roleConfig.USER;
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
        <span className="ml-1 text-[10px] opacity-70">({role})</span>
      </span>
    );
  };

  return (
    <PageContainer size="sm">
      <PageHeader
        title="プロフィール"
        titleEn="Profile"
        description="アカウント情報の確認と設定変更"
      />

      <div className="space-y-6">
        <SectionCard
          title="アカウント情報"
          titleEn="Account Information"
          icon={<span className="text-sm font-bold">人</span>}
        >
          <div className="divide-y divide-slate-100">
            <InfoRow
              label="名前"
              labelEn="Name"
              value={session?.user.name || "未設定"}
            />
            <InfoRow
              label="メールアドレス"
              labelEn="Email"
              value={session?.user.email}
            />
            <InfoRow
              label="権限"
              labelEn="Role"
              value={getRoleBadge(session?.user.role || "USER")}
            />
          </div>
        </SectionCard>

        <SectionCard
          title="セキュリティ"
          titleEn="Security"
          icon={<span className="text-sm font-bold">鍵</span>}
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              as={Link}
              href="/user/profile/change-password"
              color="primary"
              variant="flat"
            >
              パスワードを変更
            </Button>
            <Button
              as={Link}
              href="/user/profile/delete-user"
              color="danger"
              variant="light"
              isDisabled
            >
              アカウントを削除
            </Button>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            アカウント削除機能は現在準備中です。
          </p>
        </SectionCard>
      </div>
    </PageContainer>
  );
}
