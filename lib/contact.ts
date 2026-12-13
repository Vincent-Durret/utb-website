// Constantes partagées entre le formulaire (navigateur) et la route /api/contact (serveur).

export const PROJECT_OPTIONS = [
  { value: "terrasse-bois", label: "Terrasse en bois" },
  { value: "sur-pilotis", label: "Terrasse sur pilotis" },
  { value: "pergola", label: "Pergola / Abri voiture" },
  { value: "piscine", label: "Terrasse piscine" },
  { value: "amenagement", label: "Aménagement extérieur" },
  { value: "autre", label: "Autre" },
];

export const CONTACT_LIMITS = {
  maxFiles: 6,
  // Vercel limite une requête à ~4,5 Mo : on garde de la marge pour les autres champs.
  maxTotalBytes: 4 * 1024 * 1024,
  maxSide: 1600,
  jpegQuality: 0.8,
  allowedTypes: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
} as const;

export const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} Ko` : `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} Mo`;
