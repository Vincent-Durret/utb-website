import type { Metadata } from "next";
import { SITE_URL } from "./site";

// Langues du site. Le français est la langue par défaut et n'a pas de préfixe d'URL.
export const LOCALES = ["fr", "en", "it"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";

export const hasLocale = (s: string): s is Locale => (LOCALES as readonly string[]).includes(s);

export const OG_LOCALE: Record<Locale, string> = { fr: "fr_FR", en: "en_GB", it: "it_IT" };

/** Chemin d'une page dans une langue : ("fr","/contact") → "/contact", ("en","/") → "/en". */
export function localePath(lang: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Sépare la langue du reste du chemin : "/it/villes/nice" → { lang: "it", path: "/villes/nice" }. */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  // "/fr/…" arrive aussi ici : c'est le chemin interne des pages françaises (réécrites par proxy.ts).
  if (first && hasLocale(first)) {
    return { lang: first, path: `/${rest.join("/")}` };
  }
  return { lang: DEFAULT_LOCALE, path: pathname || "/" };
}

/** Balises canonical + hreflang d'une page. */
export function pageAlternates(lang: Locale, path: string): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = `${SITE_URL}${localePath(l, path)}`;
  languages["x-default"] = `${SITE_URL}${localePath(DEFAULT_LOCALE, path)}`;
  return { canonical: localePath(lang, path), languages };
}

/** Langue d'un paramètre de route (déjà validé par le layout ; repli sur le français par sécurité). */
export const asLocale = (s: string): Locale => (hasLocale(s) ? s : DEFAULT_LOCALE);
