import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import RealisationsPhotos from "@/components/shared/RealisationsPhotos";
import { GUIDE_SLUGS } from "@/lib/slugs";
import { getGuide, urlFor } from "@/lib/sanity.queries";
import CtaSection from "@/components/home/CtaSection";

const PROCESSUS = [
  {
    num: "01",
    title: "Étude",
    desc: "Prise de cotes, examen du terrain, mesure des hauteurs, étude de portance et plans.",
  },
  {
    num: "02",
    title: "Mise en place",
    desc: "Gestion administrative, structure, pose des lames et ponçage intégral de la terrasse.",
  },
  {
    num: "03",
    title: "Livraison",
    desc: "Devis personnalisé en 72h. Déplacement du lundi au samedi de 8h à 19h.",
  },
];

export const revalidate = 3600;

export async function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getGuide(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/types_services/${slug}` },
  };
}

export default async function TypeServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getGuide(slug);
  if (!service) notFound();
  const heroUrl = urlFor(service.hero.asset).width(1600).height(840).fit("crop").url();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Nos services", path: "/nos-services" },
            { name: service.title, path: `/types_services/${slug}` },
          ]),
          serviceJsonLd({
            name: service.title,
            description: service.description,
            path: `/types_services/${slug}`,
            image: heroUrl,
          }),
        ]}
      />
      {/* Hero */}
      <div className="relative h-80 md:h-[420px] bg-noir-bois">
        <Image
          src={heroUrl}
          alt={service.h1}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <div className="label-upper text-dore text-[9px] mb-3">Nos services</div>
          <h1 className="text-creme">{service.h1}</h1>
          <div className="dore-line mx-auto mt-4" />
        </div>
      </div>

      {/* Intro */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-4">
          {service.intro.map((p) => (
            <p key={p.slice(0, 40)} className="text-muted">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Processus */}
      <section className="bg-beige py-14">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="label-upper text-brun text-[9px] mb-3">Comment ça se passe</div>
            <h2 className="text-noir-bois">Notre processus</h2>
            <div className="dore-line mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROCESSUS.map((step) => (
              <div key={step.num} className="text-center">
                <div className="w-10 h-10 rounded-full bg-dore text-creme flex items-center justify-center mx-auto mb-4 label-upper text-[11px]">
                  {step.num}
                </div>
                <h3 className="text-noir-bois mb-2">{step.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RealisationsPhotos
        photos={service.gallery.map((img, i) => ({
          src: urlFor(img.asset).width(900).height(600).fit("crop").url(),
          alt: img.alt ?? `${service.h1} — photo ${i + 1}`,
        }))}
      />

      <CtaSection />
    </>
  );
}
