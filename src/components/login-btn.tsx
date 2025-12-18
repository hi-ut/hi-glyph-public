"use client";

import { Button } from "@nextui-org/button";
import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";

function LoginBtn() {
  const t = useTranslations("nav");

  return (
    <Button
      color="primary"
      variant="solid"
      size="sm"
      onClick={() => signIn()}
      className="font-medium"
    >
      {t("login")}
    </Button>
  );
}

export default LoginBtn;
