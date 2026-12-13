// Redirections des anciennes adresses (site WordPress, anciens slugs).
// Partagées entre next.config.ts (redirections HTTP) et les articles (liens du contenu réécrits dans la langue de la page).

// Anciennes URLs WordPress (articles à la racine) → nouvelles URLs /actualites-bois/[slug].
// Même slug, sauf les 3 articles dont le slug a changé dans Sanity.
const ARTICLE_SAME_SLUG = [
  "carport-voiture-en-bois-protegez-votre-vehicule-avec-style",
  "construire-une-terrasse-sur-un-terrain-en-pente",
  "faite-appel-professionnel-terrasse",
  "finitions-bois",
  "la-structure-terrasse-bois",
  "le-saturateur-terrasse-bois",
  "les-avantages-d-un-tour-de-piscine-en-bois",
  "les-bonnes-pratiques-pour-la-realisation-de-terrasses-les-lambourdes",
  "les-essences-de-bois",
  "parution-woodsurfer-magazine",
  "pergolas-en-bois-une-touche-d-elegance-pour-votre-jardin",
  "salon-eurobois-2020",
];

const ARTICLE_RENAMED: Record<string, string> = {
  "comment-entretenir-et-preserver-votre-terrasse-en-bois-conseils-experts":
    "comment-entretenir-et-preserver-votre-terrasse-en-bois-conseils-d-experts",
  "les-avantages-ecologiques-des-terrasses-en-bois":
    "les-avantages-ecologiques-des-terrasses-en-bois-pourquoi-choisir-une-option-durable",
  "les-tendances-en-matiere-de-design-despaces-exterieurs-en-bois":
    "les-tendances-en-matiere-de-design-d-espaces-exterieurs-en-bois-decouvrez-les-dernieres-inspirations",
};

// Anciens slugs des villes (préfixe "terrasses-bois-") → slugs harmonisés.
export const villeRedirects = ["cannes", "grasse", "mandelieu", "monaco", "mougins", "pegomas", "vence"].map((v) => ({
  source: `/villes/terrasses-bois-${v}`,
  destination: `/villes/${v}`,
  permanent: true,
}));

export const articleRedirects = [
  ...ARTICLE_SAME_SLUG.map((slug) => ({ source: `/${slug}`, destination: `/actualites-bois/${slug}` })),
  ...Object.entries(ARTICLE_RENAMED).map(([old, slug]) => ({
    source: `/${old}`,
    destination: `/actualites-bois/${slug}`,
  })),
].map((r) => ({ ...r, permanent: true }));

// Autres anciennes adresses
export const otherRedirects = [
  { source: "/devis", destination: "/contact" },
  { source: "/formulaire-nous-recrutons", destination: "/contact" },
  { source: "/sitemap.html", destination: "/" },
  { source: "/contactez-nous", destination: "/contact" },
  { source: "/devis/contact", destination: "/contact" },
  // Liens présents dans les articles, sans page équivalente exacte
  { source: "/faire-appel-professionnels-terrasse", destination: "/actualites-bois/faite-appel-professionnel-terrasse" },
  { source: "/mettre-en-valeur-sa-terrasse-en-bois", destination: "/actualites-bois" },
].map((r) => ({ ...r, permanent: true }));

export const LEGACY_REDIRECTS = [...articleRedirects, ...villeRedirects, ...otherRedirects];

/** Nouvelle adresse d'un ancien chemin (sans préfixe de langue), ou le chemin lui-même. */
export function resolveLegacyPath(path: string): string {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return LEGACY_REDIRECTS.find((r) => r.source === clean)?.destination ?? clean;
}
