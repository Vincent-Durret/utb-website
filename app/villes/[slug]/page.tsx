import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import RealisationsPhotos from "@/components/shared/RealisationsPhotos";
import { VILLE_SLUGS } from "@/lib/slugs";
import { getVille, urlFor } from "@/lib/sanity.queries";
import CtaSection from "@/components/home/CtaSection";

export const revalidate = 3600;

export async function generateStaticParams() {
  return VILLE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ville = await getVille(slug);
  if (!ville) return {};
  return {
    title: `Terrasse bois ${ville.name} (${ville.dept})`,
    description: ville.seoDescription,
    alternates: { canonical: `/villes/${slug}` },
  };
}

export default async function VillePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ville = await getVille(slug);
  if (!ville) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: `Terrasse bois ${ville.name}`, path: `/villes/${slug}` },
        ])}
      />
      <div className="bg-beige pt-28 pb-14 text-center">
        <div className="label-upper text-brun text-[9px] mb-3">Intervention locale</div>
        <h1 className="text-noir-bois">
          Terrasse bois {ville.name}
        </h1>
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
        photos={ville.photos.map((photo, i) => ({
          src: urlFor(photo.asset).width(900).height(600).fit("crop").url(),
          alt: photo.alt ?? `Terrasse en bois près de ${ville.name} — photo ${i + 1}`,
        }))}
      />

      <CtaSection />
    </>
  );
}
