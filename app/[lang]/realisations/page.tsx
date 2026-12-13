import type { Metadata } from "next";
import { getRealisations, urlFor } from "@/lib/sanity.queries";
import CtaSection from "@/components/home/CtaSection";
import RealisationsGallery from "@/components/realisations/RealisationsGallery";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getDictionary } from "@/dictionaries";
import { asLocale, localePath, pageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/realisations">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getDictionary(lang).realisationsPage;
  return { title: t.metaTitle, description: t.metaDescription, alternates: pageAlternates(lang, "/realisations") };
}

export const revalidate = 3600;

export default async function RealisationsPage({ params }: PageProps<"/[lang]/realisations">) {
  const lang = asLocale((await params).lang);
  const dict = getDictionary(lang);
  const t = dict.realisationsPage;
  const realisations = await getRealisations(lang);

  const items = realisations.map((r) => ({
    _id: r._id,
    title: r.title,
    location: r.location,
    service: r.service,
    images: (r.images ?? []).map((img) => ({
      url: urlFor(img.asset).width(900).height(900).url(),
      urlFull: urlFor(img.asset).width(1400).height(1050).url(),
      alt: img.alt ?? r.title,
    })),
  }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.breadcrumbHome, path: localePath(lang, "/") },
          { name: t.crumb, path: localePath(lang, "/realisations") },
        ])}
      />
      <div className="bg-beige pt-28 pb-14 text-center">
        <div className="label-upper text-brun text-[9px] mb-3">{t.kicker}</div>
        <h1 className="text-noir-bois">{t.title}</h1>
        <div className="dore-line mx-auto mt-4" />
        <p className="text-muted mt-4 max-w-md mx-auto">
          {t.intro}
        </p>
      </div>

      <RealisationsGallery items={items} />

      <CtaSection />
    </>
  );
}
