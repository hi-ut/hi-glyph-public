"use client";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/dropdown";
import { Avatar } from "@nextui-org/avatar";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";

interface Props {
  username: string;
}

function UserDropdown({ username }: Props) {
  const router = useRouter();
  const t = useTranslations("user");

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Avatar
          name={username}
          size="sm"
          className="cursor-pointer"
          classNames={{
            base: "bg-slate-700",
            name: "text-white font-medium",
          }}
        />
      </DropdownTrigger>
      <DropdownMenu aria-label={t("menu")} variant="flat">
        <DropdownItem
          key="username"
          className="h-12 gap-2"
          textValue={username}
        >
          <p className="font-medium text-slate-900">{username}</p>
          <p className="text-xs text-slate-500">{t("loggedIn")}</p>
        </DropdownItem>
        <DropdownItem
          key="profile"
          onClick={() => router.push("/user/profile")}
        >
          {t("profile")}
        </DropdownItem>
        <DropdownItem
          key="dashboard"
          onClick={() => router.push("/user/dashboard")}
        >
          {t("dashboard")}
        </DropdownItem>
        <DropdownItem key="logout" color="danger" onClick={() => signOut()}>
          {t("logout")}
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}

export default UserDropdown;
