import type { Metadata } from "next";
import LegalNoticeContent, { LEGAL_META } from "@/components/legal/LegalNoticeContent";
import { asLocale, pageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/mentions-legales">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return { ...LEGAL_META[lang], robots: { index: false }, alternates: pageAlternates(lang, "/mentions-legales") };
}

export default async function MentionsLegalesPage({ params }: PageProps<"/[lang]/mentions-legales">) {
  const lang = asLocale((await params).lang);
  return (
    <div className="bg-creme min-h-screen pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-noir-bois mb-2">{LEGAL_META[lang].title}</h1>
        <div className="dore-line mb-10" />
        <div className="max-w-none text-muted">
          <LegalNoticeContent lang={lang} />
        </div>
      </div>
    </div>
  );
}
