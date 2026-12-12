import type { MetadataRoute } from "next";
import { getActualites } from "@/lib/sanity.queries";
import { abs } from "@/lib/site";

const STATIC = ["/", "/nos-services", "/realisations", "/actualites-bois", "/a-propos", "/contact"];
const SERVICES = [
  "terrasses-en-bois",
  "terrasses-sur-pilotis",
  "terrasses-piscines-jardins",
  "pergolas",
  "amenagements-exterieurs",
  "abris-de-voiture",
];
const TYPES_SERVICES = ["terrasses-bois", "terrasses-bois-sur-pilotis", "abris-voitures-pergolas"];
const VILLES = [
  "nice",
  "antibes",
  "terrasses-bois-cannes",
  "terrasses-bois-grasse",
  "terrasses-bois-mandelieu",
  "terrasses-bois-monaco",
  "terrasses-bois-mougins",
  "terrasses-bois-pegomas",
  "terrasses-bois-vence",
  "fayence",
  "frejus",
  "la-gaude",
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const actualites = await getActualites();
  return [
    ...STATIC.map((p) => ({ url: abs(p) })),
    ...SERVICES.map((s) => ({ url: abs(`/services/${s}`) })),
    ...TYPES_SERVICES.map((s) => ({ url: abs(`/types_services/${s}`) })),
    ...VILLES.map((s) => ({ url: abs(`/villes/${s}`) })),
    ...actualites.map((a) => ({
      url: abs(`/actualites-bois/${a.slug.current}`),
      lastModified: a.publishedAt,
    })),
  ];
}
