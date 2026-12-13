import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import "../tarteaucitron-utb.css";
import { LOCALES, OG_LOCALE, hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import JsonLd from "@/components/seo/JsonLd";
import { siteJsonLd } from "@/lib/jsonld";
import SiteChrome from "@/components/layout/SiteChrome";
import CookieConsent from "@/components/CookieConsent";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: { default: t.meta.defaultTitle, template: "%s | Univers Terrasses Bois" },
    description: t.meta.description,
    metadataBase: new URL("https://www.universterrassesbois.fr"),
    robots: { index: false, follow: false },
    openGraph: {
      siteName: "Univers Terrasses Bois",
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      type: "website",
    },
  };
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={`${inter.variable} ${playfair.variable} h-full`} data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col bg-creme text-noir-bois antialiased">
        <JsonLd data={siteJsonLd(lang, t.meta.description)} />
        <CookieConsent lang={lang} />
        <I18nProvider lang={lang} dict={t}>
          <SiteChrome lang={lang} t={t}>{children}</SiteChrome>
        </I18nProvider>
      </body>
    </html>
  );
}
