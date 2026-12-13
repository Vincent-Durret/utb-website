import { sanityClient, isSanityConfigured } from "./sanity.client";
import imageUrlBuilder from "@sanity/image-url";
import type { Locale } from "./i18n";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SanityImageSource = any;

// Image URL builder
const builder = imageUrlBuilder(sanityClient);
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// Types
export type Realisation = {
  _id: string;
  title: string;
  date?: string;
  location?: string;
  service?: string;
  images: Array<{ asset: SanityImageSource; alt?: string }>;
  description?: string;
};

export type Actualite = {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  excerpt: string;
  coverImage?: { asset: SanityImageSource; alt?: string };
  body?: unknown[];
};

export type Avis = {
  _id: string;
  authorName: string;
  rating: number;
  comment: string;
  date?: string;
  order?: number;
};

// ── Langue ──────────────────────────────────────────────────────────────────
// Les textes traduits sont des objets { fr, en, it }. Ces deux expressions GROQ renvoient la langue
// demandée ($lang), sinon le français ; elles acceptent aussi l'ancienne forme (texte simple),
// pour que le site fonctionne avant comme après la migration des données.
/** Champ texte : chaîne simple ou { fr, en, it }. */
const loc = (field: string) => `select(defined(${field}.fr) => coalesce(${field}[$lang], ${field}.fr), ${field})`;
/** Champ tableau (paragraphes, contenu riche) : tableau simple ou { fr: [...], en: [...], it: [...] }. */
const locArray = (field: string) => `select(defined(${field}[0]) => ${field}, coalesce(${field}[$lang], ${field}.fr))`;

// Queries — return empty results if Sanity is not yet configured
export async function getRealisations(lang: Locale, service?: string): Promise<Realisation[]> {
  if (!isSanityConfigured) return [];
  const filter = service ? "&& service == $service" : "";
  return sanityClient.fetch(
    `*[_type == "realisation" ${filter}] | order(date desc) {
      _id, "title": ${loc("title")}, date, location, service,
      "images": images[]{asset, "alt": ${loc("alt")}},
      "description": ${loc("description")}
    }`,
    { lang, service: service ?? null }
  );
}

export async function getActualites(lang: Locale): Promise<Actualite[]> {
  if (!isSanityConfigured) return [];
  return sanityClient.fetch(
    `*[_type == "actualite"] | order(publishedAt desc) {
      _id, "title": ${loc("title")}, slug, publishedAt, "excerpt": ${loc("excerpt")},
      "coverImage": coverImage{asset, "alt": ${loc("alt")}}
    }`,
    { lang }
  );
}

export async function getActualite(slug: string, lang: Locale): Promise<Actualite | null> {
  if (!isSanityConfigured) return null;
  return sanityClient.fetch(
    `*[_type == "actualite" && slug.current == $slug][0] {
      _id, "title": ${loc("title")}, slug, publishedAt, "excerpt": ${loc("excerpt")},
      "coverImage": coverImage{asset, "alt": ${loc("alt")}},
      "body": ${locArray("body")}[]{
        ...,
        _type == "image" => { ..., asset-> }
      }
    }`,
    { slug, lang }
  );
}

export async function getAvis(): Promise<Avis[]> {
  if (!isSanityConfigured) return [];
  return sanityClient.fetch(
    `*[_type == "avis"] | order(order asc, date desc) {
      _id, authorName, rating, comment, date, order
    }`
  );
}

// ── Pages à contenu fixe : services, guides, villes ──────────────────────────

export type PageImage = { asset: SanityImageSource; alt?: string };

export type ContentPage = {
  title: string;
  h1: string;
  description: string;
  intro: string[];
  hero: PageImage;
  gallery: PageImage[];
};

export type VilleDoc = {
  name: string;
  dept: string;
  seoDescription: string;
  intro: string[];
  photos: PageImage[];
};

const CONTENT_PAGE_PROJECTION = `{
  "title": ${loc("title")}, "h1": ${loc("h1")}, "description": ${loc("description")}, "intro": ${locArray("intro")},
  "hero": hero{asset, "alt": ${loc("alt")}},
  "gallery": coalesce(gallery[]{asset, "alt": ${loc("alt")}}, [])
}`;

async function getContentPage(type: "service" | "guide", slug: string, lang: Locale): Promise<ContentPage | null> {
  if (!isSanityConfigured) return null;
  return sanityClient.fetch(
    `*[_type == $type && slug == $slug][0] ${CONTENT_PAGE_PROJECTION}`,
    { type, slug, lang }
  );
}

export const getService = (slug: string, lang: Locale) => getContentPage("service", slug, lang);
export const getGuide = (slug: string, lang: Locale) => getContentPage("guide", slug, lang);

export async function getVille(slug: string, lang: Locale): Promise<VilleDoc | null> {
  if (!isSanityConfigured) return null;
  return sanityClient.fetch(
    `*[_type == "ville" && slug == $slug][0] {
      "name": ${loc("name")}, dept, "seoDescription": ${loc("seoDescription")}, "intro": ${locArray("intro")},
      "photos": coalesce(photos[]{asset, "alt": ${loc("alt")}}, [])
    }`,
    { slug, lang }
  );
}
