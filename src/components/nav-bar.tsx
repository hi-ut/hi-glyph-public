"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@nextui-org/navbar";
import { Link } from "@nextui-org/link";
import { Button } from "@nextui-org/button";

import UserDropdown from "./user-dropdown";
import LoginBtn from "./login-btn";
import LocaleSwitcher from "./locale-switcher";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

export default function NavBar() {
  const { data: session, status } = useSession();
  const username = session?.user?.name as string;
  const role = session?.user?.role as string;
  const pathname = usePathname();
  const t = useTranslations("nav");

  const links = [
    { name: t("home"), href: "/" },
    { name: t("characters"), href: "/characters" },
    { name: t("glyphs"), href: "/glyphs" },
    { name: "API", href: "/api-docs" },
    { name: t("admin"), href: "/admin", role: "ADMIN" },
  ];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <Navbar
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      isBordered
      maxWidth="full"
      classNames={{
        base: "bg-white/80 backdrop-blur-md",
        wrapper: "px-4 sm:px-6",
      }}
    >
      <NavbarContent justify="start">
        <NavbarContent className="sm:hidden" justify="start">
          <NavbarMenuToggle
            aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
          />
        </NavbarContent>

        <NavbarBrand className="mr-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">字</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-lg text-slate-800 leading-tight">Hi Glyph</span>
              <span className="text-[10px] text-slate-500 leading-tight">{t("tagline")}</span>
            </div>
          </Link>
        </NavbarBrand>

        <NavbarContent className="hidden sm:flex gap-1">
          {links.map((link) => {
            if (link.role && link.role !== role) {
              return null;
            }
            const active = isActive(link.href);
            return (
              <NavbarItem key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    active
                      ? "bg-slate-100 text-slate-900 font-medium"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                </Link>
              </NavbarItem>
            );
          })}
        </NavbarContent>
      </NavbarContent>

      <NavbarContent as="div" className="items-center gap-2" justify="end">
        <NavbarItem className="hidden sm:flex">
          <LocaleSwitcher />
        </NavbarItem>
        {session ? (
          <UserDropdown username={username} />
        ) : (
          <>
            <Button
              as={Link}
              href="/auth/register"
              variant="light"
              size="sm"
              className="text-slate-600"
            >
              {t("register")}
            </Button>
            <LoginBtn />
          </>
        )}
      </NavbarContent>

      <NavbarMenu className="pt-4 bg-white/95 backdrop-blur-md">
        {links.map((item) => {
          if (item.role && item.role !== role) {
            return null;
          }
          const active = isActive(item.href);
          return (
            <NavbarMenuItem key={item.href}>
              <Link
                className={`w-full py-3 px-4 rounded-lg ${
                  active ? "bg-slate-100 font-medium" : ""
                }`}
                href={item.href}
                size="lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            </NavbarMenuItem>
          );
        })}
        <NavbarMenuItem className="pt-4 border-t border-slate-200 mt-2">
          <div className="px-4 py-2">
            <LocaleSwitcher />
          </div>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}
