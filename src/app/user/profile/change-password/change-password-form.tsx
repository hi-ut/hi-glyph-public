"use client";

import { Button, Input } from "@nextui-org/react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { changePassword } from "./actions";

export default function ChangeUserPasswordForm({
  userEmail,
}: {
  userEmail?: string;
}) {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  if (!userEmail) {
    toast.error("メールアドレスが必要です");
    return null;
  }

  const onSubmit = async (data: any) => {
    if (data.newPassword !== data.confirmNewPassword) {
      toast.error("パスワードが一致しません");
      return;
    }
    if (data.newPassword.length < 6) {
      toast.error("パスワードは6文字以上で入力してください");
      return;
    }
    try {
      await changePassword({
        userEmail,
        newPassword: data.newPassword,
      });
      toast.success("パスワードを変更しました");
      reset();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div>
        <Input
          type="password"
          label="新しいパスワード"
          placeholder="6文字以上で入力"
          id="newPassword"
          variant="bordered"
          {...register("newPassword", { required: true, minLength: 6 })}
        />
        {errors.newPassword && (
          <span className="text-xs text-red-500 mt-1">
            パスワードを入力してください（6文字以上）
          </span>
        )}
      </div>

      <div>
        <Input
          type="password"
          label="新しいパスワード（確認）"
          placeholder="もう一度入力"
          id="confirmNewPassword"
          variant="bordered"
          {...register("confirmNewPassword", { required: true })}
        />
        {errors.confirmNewPassword && (
          <span className="text-xs text-red-500 mt-1">
            確認用パスワードを入力してください
          </span>
        )}
      </div>

      <Button
        type="submit"
        color="primary"
        className="mt-2"
        isLoading={isSubmitting}
      >
        パスワードを変更
      </Button>
    </form>
  );
}
