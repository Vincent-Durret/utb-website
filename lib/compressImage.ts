import { CONTACT_LIMITS } from "./contact";

// Réduit une photo dans le navigateur : côté le plus long limité, recompressée en JPEG.
// Les téléphones produisent des photos de 3 à 8 Mo, inutiles pour chiffrer un devis.
export async function compressImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, CONTACT_LIMITS.maxSide / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas indisponible");
  ctx.fillStyle = "#fff"; // fond blanc pour les PNG transparents
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", CONTACT_LIMITS.jpegQuality)
  );
  if (!blob) throw new Error("compression impossible");

  // Si le fichier d'origine est déjà plus léger, on le garde tel quel.
  const allowed = (CONTACT_LIMITS.allowedTypes as readonly string[]).includes(file.type);
  if (allowed && file.size <= blob.size) return file;

  const baseName = file.name.replace(/\.[^.]+$/, "") || "photo";
  return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
}
