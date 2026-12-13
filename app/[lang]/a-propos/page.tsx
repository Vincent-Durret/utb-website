import type { Metadata } from "next";
import Image from "next/image";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getDictionary } from "@/dictionaries";
import { asLocale, localePath, pageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/a-propos">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getDictionary(lang).about;
  return { title: t.metaTitle, description: t.metaDescription, alternates: pageAlternates(lang, "/a-propos") };
}

export default async function AProposPage({ params }: PageProps<"/[lang]/a-propos">) {
  const lang = asLocale((await params).lang);
  const dict = getDictionary(lang);
  const t = dict.about;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.breadcrumbHome, path: localePath(lang, "/") },
          { name: t.crumb, path: localePath(lang, "/a-propos") },
        ])}
      />
      <div className="bg-beige pt-28 pb-14 text-center">
        <div className="label-upper text-brun text-[9px] mb-3">{t.kicker}</div>
        <h1 className="text-noir-bois">{t.title}</h1>
        <div className="dore-line mx-auto mt-4" />
      </div>

      {/* Expertise section */}
      <section className="bg-creme py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div>
            <div className="label-upper text-brun text-[9px] mb-3">{t.expertiseKicker}</div>
            <h2 className="text-noir-bois mb-4">{t.expertiseTitle}</h2>
            <div className="dore-line mb-6" />
            {t.paragraphs.map((para) => (
              <p key={para} className="text-muted mb-4">{para}</p>
            ))}
            <p className="text-muted mb-4"><strong className="text-dore">{t.plus}</strong></p>
          </div>
          <div className="relative aspect-[4/3]">
            <div className="absolute inset-0 bg-gradient-to-br from-beige-card to-brun/20" />
            <Image
              src="/images/realisations/imgi_4_constructeur-contour-piscine-terrasse-bois-mougin-nice-valbonne.jpg"
              alt={t.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Avantages pilotis */}
      <section className="bg-beige py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-noir-bois">{t.advantagesTitle}</h2>
            <div className="dore-line mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {t.advantages.map((avantage) => (
              <div key={avantage} className="flex items-center gap-2 py-2">
                <span className="text-dore mt-0.5 flex-shrink-0">✓</span>
                <span className="text-noir-bois text-texte">{avantage}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zone + assurance */}
      <section className="bg-creme py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-noir-bois mb-4">{t.zoneTitle}</h2>
          <div className="dore-line mx-auto mb-6" />
          <p className="text-muted mb-4">
            {t.zoneBefore} <strong className="text-dore">{t.zone06}</strong> {t.zoneAnd}{" "}
            <strong className="text-dore">{t.zone83}</strong>{t.zoneAfter}
          </p>
          <p className="text-muted mb-8">
            {t.zoneBeyond}
          </p>
          <div className="bg-beige border border-beige-card p-6 inline-block">
            <p className="text-muted text-texte leading-relaxed">
              {t.insuranceBefore} <strong className="text-dore">{t.insuranceRc}</strong> {t.insuranceAnd}{" "}
              <strong className="text-dore">{t.insuranceDecennale}</strong> {t.insuranceAfter}
            </p>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
