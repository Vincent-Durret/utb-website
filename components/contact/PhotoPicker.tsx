"use client";

import { useEffect, useId, useRef, useState } from "react";
import { compressImage } from "@/lib/compressImage";
import { CONTACT_LIMITS, formatSize } from "@/lib/contact";

type Photo = { id: string; file: File; url: string | null }; // url = aperçu (images seulement)

const isPdf = (file: File) => file.type === "application/pdf";

export default function PhotoPicker({ onChange }: { onChange: (files: File[]) => void }) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Libère les miniatures quand le composant disparaît
  const photosRef = useRef(photos);
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);
  useEffect(() => () => photosRef.current.forEach((p) => p.url && URL.revokeObjectURL(p.url)), []);

  const total = photos.reduce((sum, p) => sum + p.file.size, 0);

  function update(next: Photo[]) {
    setPhotos(next);
    onChange(next.map((p) => p.file));
  }

  async function handleFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    const picked = Array.from(list);
    if (inputRef.current) inputRef.current.value = "";
    setError("");

    const room = CONTACT_LIMITS.maxFiles - photos.length;
    const messages: string[] = [];
    if (picked.length > room) {
      messages.push(`${CONTACT_LIMITS.maxFiles} fichiers au maximum : certains n'ont pas été ajoutés.`);
    }

    setBusy(true);
    const added: Photo[] = [];
    let running = total;
    for (const file of picked.slice(0, Math.max(room, 0))) {
      try {
        // Les photos sont réduites ; les PDF sont envoyés tels quels.
        const small = isPdf(file) ? file : await compressImage(file);
        if (running + small.size > CONTACT_LIMITS.maxTotalBytes) {
          messages.push(`« ${file.name} » (${formatSize(small.size)}) n'a pas été ajouté : le total dépasserait ${formatSize(CONTACT_LIMITS.maxTotalBytes)}.`);
          continue;
        }
        running += small.size;
        added.push({ id: crypto.randomUUID(), file: small, url: isPdf(small) ? null : URL.createObjectURL(small) });
      } catch {
        messages.push(`« ${file.name} » n'a pas pu être lue (format non pris en charge).`);
      }
    }
    setBusy(false);
    if (added.length) update([...photos, ...added]);
    setError(messages.join(" "));
  }

  function remove(id: string) {
    const target = photos.find((p) => p.id === id);
    if (target?.url) URL.revokeObjectURL(target.url);
    setError("");
    update(photos.filter((p) => p.id !== id));
  }

  const full = photos.length >= CONTACT_LIMITS.maxFiles;
  const help = `Facultatif. Jusqu'à ${CONTACT_LIMITS.maxFiles} fichiers : photos (JPEG, PNG, WebP), réduites automatiquement avant l'envoi, ou documents PDF (plans, devis…). Poids total maximum : ${formatSize(CONTACT_LIMITS.maxTotalBytes)}.`;
  const summary =
    photos.length === 0
      ? "Aucun fichier choisi"
      : `${photos.length} fichier${photos.length > 1 ? "s" : ""} sélectionné${photos.length > 1 ? "s" : ""}`;

  return (
    <div>
      <label htmlFor={inputId} className="label-upper text-[9px] text-brun block mb-1.5">
        Photos ou documents de votre projet
      </label>
      <p id={`${inputId}-help`} className="text-muted text-xs mb-3">
        {help}
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={CONTACT_LIMITS.allowedTypes.join(",")}
          multiple
          disabled={busy || full}
          aria-describedby={`${inputId}-help`}
          onChange={(e) => handleFiles(e.target.files)}
          className="sr-only peer"
        />
        {/* Le texte du champ natif dépend de la langue du navigateur : on le remplace pour tout écrire en français */}
        <label
          htmlFor={inputId}
          className="btn btn-outline btn-sm cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-dore peer-disabled:opacity-50 peer-disabled:cursor-not-allowed"
        >
          Choisir des fichiers
        </label>
        <span className="text-muted text-sm">{summary}</span>
      </div>

      <div aria-live="polite" className="mt-2 text-xs">
        {busy && <p className="text-brun">Préparation des photos…</p>}
        {error && <p className="text-red-700">{error}</p>}
      </div>

      {photos.length > 0 && (
        <>
          <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {photos.map((p) => (
              <li key={p.id} className="relative bg-white border border-beige-card">
                {p.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.url} alt={`Aperçu : ${p.file.name}`} className="w-full aspect-[4/3] object-cover" />
                ) : (
                  <div
                    className="w-full aspect-[4/3] bg-beige flex items-center justify-center label-upper text-brun"
                    role="img"
                    aria-label={`Document PDF : ${p.file.name}`}
                  >
                    PDF
                  </div>
                )}
                <div className="px-2 py-1.5 text-[11px] text-muted truncate">
                  {p.file.name} · {formatSize(p.file.size)}
                </div>
                <button
                  type="button"
                  onClick={() => remove(p.id)}
                  aria-label={`Retirer le fichier ${p.file.name}`}
                  className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-noir-bois/80 text-white text-sm leading-none hover:bg-noir-bois focus-visible:outline-offset-2"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">
            {photos.length} / {CONTACT_LIMITS.maxFiles} fichiers · {formatSize(total)} sur {formatSize(CONTACT_LIMITS.maxTotalBytes)}
          </p>
        </>
      )}
    </div>
  );
}
