import type { MetadataRoute } from "next";
import { LOCALES, localePath } from "@/lib/i18n";
import { getActualites } from "@/lib/sanity.queries";
import { abs } from "@/lib/site";
import { GUIDE_SLUGS, SERVICE_SLUGS, VILLE_SLUGS } from "@/lib/slugs";

const STATIC = ["/", "/nos-services", "/realisations", "/actualites-bois", "/a-propos", "/contact", "/politique-de-confidentialite"];

export const revalidate = 3600;

/** Chaque page dans les trois langues, avec les liens hreflang vers ses traductions. */
function entries(path: string, lastModified?: string): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(LOCALES.map((l) => [l, abs(localePath(l, path))])),
    "x-default": abs(path),
  };
  return LOCALES.map((l) => ({ url: abs(localePath(l, path)), ...(lastModified ? { lastModified } : {}), alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const actualites = await getActualites("fr");
  return [
    ...STATIC.flatMap((p) => entries(p)),
    ...SERVICE_SLUGS.flatMap((s) => entries(`/services/${s}`)),
    ...GUIDE_SLUGS.flatMap((s) => entries(`/types_services/${s}`)),
    ...VILLE_SLUGS.flatMap((s) => entries(`/villes/${s}`)),
    ...actualites.flatMap((a) => entries(`/actualites-bois/${a.slug.current}`, a.publishedAt)),
  ];
}
