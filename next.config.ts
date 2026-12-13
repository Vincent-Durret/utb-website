import type { NextConfig } from "next";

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
const villeRedirects = ["cannes", "grasse", "mandelieu", "monaco", "mougins", "pegomas", "vence"].map((v) => ({
  source: `/villes/terrasses-bois-${v}`,
  destination: `/villes/${v}`,
  permanent: true,
}));

const articleRedirects = [
  ...ARTICLE_SAME_SLUG.map((slug) => ({ source: `/${slug}`, destination: `/actualites-bois/${slug}` })),
  ...Object.entries(ARTICLE_RENAMED).map(([old, slug]) => ({
    source: `/${old}`,
    destination: `/actualites-bois/${slug}`,
  })),
].map((r) => ({ ...r, permanent: true }));

const nextConfig: NextConfig = {
  // 404 globale : le site a deux layouts racines (app/[lang] et app/studio).
  experimental: { globalNotFound: true },
  images: {
    minimumCacheTTL: 2678400, // 31 jours
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "www.universterrassesbois.fr",
      },
    ],
  },
  async redirects() {
    return [
      ...articleRedirects,
      ...villeRedirects,
      { source: "/devis", destination: "/contact", permanent: true },
      { source: "/formulaire-nous-recrutons", destination: "/contact", permanent: true },
      { source: "/sitemap.html", destination: "/", permanent: true },
      {
        source: "/contactez-nous",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/devis/contact",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
