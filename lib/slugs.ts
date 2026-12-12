// Liste unique des slugs (en dur : pas de nouvelle ville ni de nouveau service prévus).
// Utilisée par les pages (generateStaticParams) et par le sitemap.
export const SERVICE_SLUGS = [
  "terrasses-en-bois",
  "terrasses-sur-pilotis",
  "terrasses-piscines-jardins",
  "pergolas",
  "amenagements-exterieurs",
  "abris-de-voiture",
] as const;

export const GUIDE_SLUGS = [
  "terrasses-bois",
  "terrasses-bois-sur-pilotis",
  "abris-voitures-pergolas",
] as const;

export const VILLE_SLUGS = [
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
] as const;
