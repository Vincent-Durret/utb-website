import { SITE_URL, SITE_NAME, SITE_PHONE, SITE_EMAIL, abs } from "./site";
import { localePath, type Locale } from "./i18n";

export const ORG_ID = `${SITE_URL}/#organization`;
/** Identifiant du site dans une langue (une entité WebSite par langue). */
export const websiteId = (lang: Locale) => `${abs(localePath(lang, "/"))}/#website`;

/** Entreprise + site, dans la langue de la page. `description` vient du dictionnaire (meta.description). */
export function siteJsonLd(lang: Locale, description: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/logo.png`,
      description,
      telephone: SITE_PHONE,
      email: SITE_EMAIL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "1503 Route des Dolines",
        addressLocality: "Valbonne",
        postalCode: "06560",
        addressCountry: "FR",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Alpes-Maritimes" },
        { "@type": "AdministrativeArea", name: "Var" },
        { "@type": "Country", name: "Monaco" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "19:00",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId(lang),
      url: abs(localePath(lang, "/")),
      name: SITE_NAME,
      inLanguage: lang,
      publisher: { "@id": ORG_ID },
    },
  ];
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(s: { name: string; description: string; path: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: abs(s.path),
    ...(s.image ? { image: s.image } : {}),
    provider: { "@id": ORG_ID },
    areaServed: ["Alpes-Maritimes", "Var", "Monaco"],
  };
}

export function articleJsonLd(a: {
  title: string;
  description?: string;
  path: string;
  datePublished: string;
  image?: string;
  lang: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    ...(a.description ? { description: a.description } : {}),
    mainEntityOfPage: abs(a.path),
    datePublished: a.datePublished,
    ...(a.image ? { image: a.image } : {}),
    inLanguage: a.lang,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
