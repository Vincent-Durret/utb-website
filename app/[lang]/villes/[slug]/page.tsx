import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import RealisationsPhotos from "@/components/shared/RealisationsPhotos";
import { fmt, getDictionary } from "@/dictionaries";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { asLocale, localePath, pageAlternates } from "@/lib/i18n";
import { VILLE_SLUGS } from "@/lib/slugs";
import { getVille, urlFor } from "@/lib/sanity.queries";

export const revalidate = 3600;

export async function generateStaticParams() {
  return VILLE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/villes/[slug]">): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = asLocale(langParam);
  const ville = await getVille(slug, lang);
  if (!ville) return {};
  return {
    title: fmt(getDictionary(lang).contentPages.villeMetaTitle, { name: ville.name, dept: ville.dept }),
    description: ville.seoDescription,
    alternates: pageAlternates(lang, `/villes/${slug}`),
  };
}

export default async function VillePage({ params }: PageProps<"/[lang]/villes/[slug]">) {
  const { lang: langParam, slug } = await params;
  const lang = asLocale(langParam);
  const ville = await getVille(slug, lang);
  if (!ville) notFound();
  const dict = getDictionary(lang);
  const t = dict.contentPages;
  const title = fmt(t.villeTitle, { name: ville.name });

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.breadcrumbHome, path: localePath(lang, "/") },
          { name: title, path: localePath(lang, `/villes/${slug}`) },
        ])}
      />
      <div className="bg-beige pt-28 pb-14 text-center">
        <div className="label-upper text-brun text-[9px] mb-3">{t.villeKicker}</div>
        <h1 className="text-noir-bois">{title}</h1>
        <div className="dore-line mx-auto mt-4" />
      </div>

      <section className="bg-creme py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          {ville.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <RealisationsPhotos
        lang={lang}
        t={dict}
        photos={ville.photos.map((photo, i) => ({
          src: urlFor(photo.asset).width(900).height(600).fit("crop").url(),
          alt: photo.alt ?? fmt(t.villePhotoAlt, { name: ville.name, n: i + 1 }),
        }))}
      />

      <CtaSection />
    </>
  );
}
