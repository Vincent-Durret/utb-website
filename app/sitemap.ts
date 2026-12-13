import type { MetadataRoute } from "next";
import { getActualites } from "@/lib/sanity.queries";
import { abs } from "@/lib/site";
import { GUIDE_SLUGS, SERVICE_SLUGS, VILLE_SLUGS } from "@/lib/slugs";

const STATIC = ["/", "/nos-services", "/realisations", "/actualites-bois", "/a-propos", "/contact", "/politique-de-confidentialite"];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const actualites = await getActualites("fr");
  return [
    ...STATIC.map((p) => ({ url: abs(p) })),
    ...SERVICE_SLUGS.map((s) => ({ url: abs(`/services/${s}`) })),
    ...GUIDE_SLUGS.map((s) => ({ url: abs(`/types_services/${s}`) })),
    ...VILLE_SLUGS.map((s) => ({ url: abs(`/villes/${s}`) })),
    ...actualites.map((a) => ({
      url: abs(`/actualites-bois/${a.slug.current}`),
      lastModified: a.publishedAt,
    })),
  ];
}
