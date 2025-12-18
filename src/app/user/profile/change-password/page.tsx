import { authOptions } from "@/lib/auth-option";
import { getServerSession } from "next-auth";
import { PageContainer, PageHeader, SectionCard } from "@/components/ui";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";
import ChangeUserPasswordForm from "./change-password-form";

export default async function UserChangePasswordPage() {
  const session = await getServerSession(authOptions);
  const userEmail = session?.user?.email;

  return (
    <PageContainer size="sm">
      <PageHeader
        title="パスワード変更"
        titleEn="Change Password"
        description="新しいパスワードを設定してください"
      />

      <SectionCard
        title="新しいパスワード"
        titleEn="New Password"
        icon={<span className="text-sm font-bold">鍵</span>}
      >
        <div className="mb-4 p-3 bg-slate-50 rounded-lg">
          <p className="text-sm text-slate-500">アカウント</p>
          <p className="font-medium text-slate-900">{userEmail}</p>
        </div>
        <ChangeUserPasswordForm userEmail={userEmail} />
      </SectionCard>

      <div className="mt-6">
        <Button as={Link} href="/user/profile" variant="light" size="sm">
          ← プロフィールに戻る
        </Button>
      </div>
    </PageContainer>
  );
}
