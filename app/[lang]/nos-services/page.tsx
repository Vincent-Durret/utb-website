import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getDictionary, fmt } from "@/dictionaries";
import { asLocale, localePath, pageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/nos-services">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getDictionary(lang).servicesIndex;
  return { title: t.metaTitle, description: t.metaDescription, alternates: pageAlternates(lang, "/nos-services") };
}

const SERVICE_CARDS = [
  {
    href: "/services/terrasses-en-bois",
    img: "/images/nos-services/1-terrasse_bois_cote_dazur-q81nzb2axmfiyd11dxth8estlbhlpp9536acmahdi6.jpg",
  },
  {
    href: "/services/terrasses-piscines-jardins",
    img: "/images/nos-services/2-constructeur-contour-piscine-terrasse-bois-mougin-nice-valbonne-q81n7ktpbkh0gh",
  },
  {
    href: "/services/abris-de-voiture",
    img: "/images/nos-services/3-abri_voiture_bois-Nice-AntibeCannes-1-q81o6wlc6etysvzq0q1wvzrygg1exmf14s4n9t7t",
  },
  {
    href: "/services/terrasses-sur-pilotis",
    img: "/images/nos-services/4-entreprise-specialiste-terrasse-bois-sur-pilotis-frejus-grasse-mandelieu-q81o4",
  },
  {
    href: "/services/amenagements-exterieurs",
    img: "/images/nos-services/5-realisation-cache-pot-bois-sur-mesure-entrprise-valbonne-Nice-Mougin-q81o6bww0",
  },
  {
    href: "/services/pergolas",
    img: "/images/nos-services/6-constructeur-entreprise-pergolas-bois-alpes-maritimes-var-q81o7bmr7rejyndvkwjx",
  },
];

export default async function NosServicesPage({ params }: PageProps<"/[lang]/nos-services">) {
  const lang = asLocale((await params).lang);
  const dict = getDictionary(lang);
  const t = dict.servicesIndex;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.breadcrumbHome, path: localePath(lang, "/") },
          { name: t.crumb, path: localePath(lang, "/nos-services") },
        ])}
      />
      {/* Header */}
      <div className="bg-beige pt-28 pb-14 text-center">
        <div className="label-upper text-brun text-[9px] mb-3">{t.kicker}</div>
        <h1 className="text-noir-bois">{t.title}</h1>
        <div className="dore-line mx-auto mt-4 mb-6" />
        <p className="text-muted max-w-xl mx-auto px-6">
          {t.intro}
        </p>
      </div>

      {/* Grille */}
      <section className="bg-creme py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SERVICE_CARDS.map((card, i) => (
              <Link
                key={card.href}
                href={localePath(lang, card.href)}
                aria-label={fmt(t.cardAria, { name: t.cards[i] })}
                className="group block relative aspect-[4/3] bg-beige overflow-hidden"
              >
                <Image
                  src={card.img}
                  alt={t.cards[i]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={i < 3}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h2 className="text-creme text-titre-secondaire">{t.cards[i]}</h2>
                  <span className="label-upper text-dore text-[9px]">{t.discover}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
