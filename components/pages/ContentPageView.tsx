import Image from "next/image";
import CtaSection from "@/components/home/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import RealisationsPhotos from "@/components/shared/RealisationsPhotos";
import { fmt, getDictionary } from "@/dictionaries";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { localePath, type Locale } from "@/lib/i18n";
import { urlFor, type ContentPage } from "@/lib/sanity.queries";

// Page service (/services/…) ou guide (/types_services/…) : même mise en page, textes du processus différents.
export default function ContentPageView({
  page,
  path,
  lang,
  variant,
}: {
  page: ContentPage;
  path: string;
  lang: Locale;
  variant: "service" | "guide";
}) {
  const dict = getDictionary(lang);
  const t = dict.contentPages;
  const steps = variant === "service" ? t.processService : t.processGuide;
  const heroUrl = urlFor(page.hero.asset).width(1600).height(840).fit("crop").url();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: dict.breadcrumbHome, path: localePath(lang, "/") },
            { name: dict.servicesIndex.crumb, path: localePath(lang, "/nos-services") },
            { name: page.title, path: localePath(lang, path) },
          ]),
          serviceJsonLd({ name: page.title, description: page.description, path: localePath(lang, path), image: heroUrl }),
        ]}
      />
      {/* Hero */}
      <div className="relative h-80 md:h-[420px] bg-noir-bois">
        <Image src={heroUrl} alt={page.hero.alt ?? page.h1} fill priority sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <div className="label-upper text-dore text-[9px] mb-3">{t.servicesKicker}</div>
          <h1 className="text-creme">{page.h1}</h1>
          <div className="dore-line mx-auto mt-4" />
        </div>
      </div>

      {/* Intro */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-4">
          {page.intro.map((p) => (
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
            <div className="label-upper text-brun text-[9px] mb-3">
              {variant === "service" ? t.processKickerService : t.processKickerGuide}
            </div>
            <h2 className="text-noir-bois">{t.processTitle}</h2>
            <div className="dore-line mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="w-10 h-10 rounded-full bg-dore text-creme flex items-center justify-center mx-auto mb-4 label-upper text-[11px]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-noir-bois mb-2">{step.title}</h3>
                <p className={`text-muted ${variant === "service" ? "text-sm" : "text-xs"} leading-relaxed`}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RealisationsPhotos
        lang={lang}
        t={dict}
        photos={page.gallery.map((img, i) => ({
          src: urlFor(img.asset).width(900).height(600).fit("crop").url(),
          alt: img.alt ?? fmt(t.photoAlt, { title: page.h1, n: i + 1 }),
        }))}
      />

      <CtaSection />
    </>
  );
}
