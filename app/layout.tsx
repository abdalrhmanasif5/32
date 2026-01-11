import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";

import "@/styles/globals.css";
import { Providers } from "@/components/providers";
import { getDir, getLang } from "@/lib/i18n";
import { BRAND } from "@/lib/brand";

const fontArabic = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  display: "swap"
});

const fontLatin = Inter({
  subsets: ["latin"],
  variable: "--font-latin",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: `${BRAND.companyAr} | ${BRAND.companyEn}`,
    template: `%s | ${BRAND.companyEn}`
  },
  description: BRAND.sloganAr,
  metadataBase: new URL(process.env.NEXTAUTH_URL || "http://localhost:3000"),
  openGraph: {
    title: `${BRAND.companyAr} | ${BRAND.companyEn}`,
    description: BRAND.sloganAr,
    type: "website"
  },
  icons: {
    icon: "/brand/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = getLang();
  const dir = getDir(lang);

  return (
    <html lang={lang} dir={dir} className={`${fontArabic.variable} ${fontLatin.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

