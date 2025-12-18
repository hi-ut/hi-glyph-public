import "./globals.css";

import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { Providers } from "./providers";
import CommonNavBar from "@/components/nav-bar";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-option";
import Container from "@/components/container";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

export const metadata: Metadata = {
  title: "Hi Glyph",
  description: "A lightweight Chinese character glyph platform.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} data-theme="corporate">
      <body>
        <NextIntlClientProvider messages={messages}>
          <Providers
            className="flex flex-col justify-between min-h-screen"
            session={session}
          >
            <Container>
              <CommonNavBar />
              {children}
            </Container>
            <Footer />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
