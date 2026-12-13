import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import PrivacyContent, { PRIVACY_META } from "@/components/legal/PrivacyContent";
import { getDictionary } from "@/dictionaries";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { asLocale, localePath, pageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/politique-de-confidentialite">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return { ...PRIVACY_META[lang], alternates: pageAlternates(lang, "/politique-de-confidentialite") };
}

export default async function PolitiqueConfidentialitePage({ params }: PageProps<"/[lang]/politique-de-confidentialite">) {
  const lang = asLocale((await params).lang);
  const meta = PRIVACY_META[lang];
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: getDictionary(lang).breadcrumbHome, path: localePath(lang, "/") },
          { name: meta.title, path: localePath(lang, "/politique-de-confidentialite") },
        ])}
      />
      <div className="bg-creme min-h-screen pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-noir-bois mb-2">{meta.title}</h1>
          <div className="dore-line mb-8" />
          <PrivacyContent lang={lang} />
        </div>
      </div>
    </>
  );
}
