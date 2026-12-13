import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getDictionary } from "@/dictionaries";
import { asLocale, localePath, pageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getDictionary(lang).contactPage;
  return { title: t.metaTitle, description: t.metaDescription, alternates: pageAlternates(lang, "/contact") };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const lang = asLocale((await params).lang);
  const dict = getDictionary(lang);
  const t = dict.contactPage;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.breadcrumbHome, path: localePath(lang, "/") },
          { name: t.crumb, path: localePath(lang, "/contact") },
        ])}
      />
      <div className="bg-beige pt-28 pb-14 text-center">
        <div className="label-upper text-brun text-[9px] mb-3">{t.kicker}</div>
        <h1 className="text-noir-bois">{t.title}</h1>
        <div className="dore-line mx-auto mt-4" />
      </div>

      <section className="bg-creme py-16" aria-labelledby="form-title">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-noir-bois mb-6">{t.detailsTitle}</h2>
            <div className="space-y-4 text-muted">
              <div>
                <div className="label-upper text-dore text-[9px] mb-1">{t.address}</div>
                <p data-i18n-skip>1503 Route des Dolines<br />06560 Valbonne – Sophia Antipolis</p>
              </div>
              <div>
                <div className="label-upper text-dore text-[9px] mb-1">{t.phone}</div>
                <a href="tel:+33755625251" className="hover:text-brun transition-colors">{dict.phone}</a>
              </div>
              <div>
                <div className="label-upper text-dore text-[9px] mb-1">{t.email}</div>
                <a href="mailto:contact@universterrassesbois.fr" className="hover:text-brun transition-colors">
                  contact@universterrassesbois.fr
                </a>
              </div>
              <div>
                <div className="label-upper text-dore text-[9px] mb-1">{t.hours}</div>
                <p>{t.hoursValue}</p>
              </div>
            </div>

            <h2 className="text-noir-bois mt-12 mb-6">{t.zoneTitle}</h2>
            <p className="text-muted mb-4">
              {t.zoneBefore} <strong className="text-dore">{t.zone06}</strong> {t.zoneAnd}{" "}
              <strong className="text-dore">{t.zone83}</strong>{t.zoneAfter}
            </p>
            {t.zoneExtra && <p className="text-muted mb-4">{t.zoneExtra}</p>}
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
