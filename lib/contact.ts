// Constantes partagées entre le formulaire (navigateur) et la route /api/contact (serveur).

// Types de projet proposés (libellés dans le dictionnaire : form.projectOptions).
export const PROJECT_VALUES = ["terrasse-bois", "sur-pilotis", "pergola", "piscine", "amenagement", "autre"] as const;
export type ProjectValue = (typeof PROJECT_VALUES)[number];

export const CONTACT_LIMITS = {
  maxFiles: 6,
  // Vercel limite une requête à ~4,5 Mo : on garde de la marge pour les autres champs.
  maxTotalBytes: 4 * 1024 * 1024,
  maxSide: 1600,
  jpegQuality: 0.8,
  allowedTypes: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
} as const;

type SizeUnits = { kb: string; mb: string; decimal: string };
const FR_UNITS: SizeUnits = { kb: "Ko", mb: "Mo", decimal: "," };

/** Taille lisible dans la langue de la page (unités du dictionnaire : form.units). */
export const formatSize = (bytes: number, units: SizeUnits = FR_UNITS) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} ${units.kb}`
    : `${(bytes / 1024 / 1024).toFixed(1).replace(".", units.decimal)} ${units.mb}`;
