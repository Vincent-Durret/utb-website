import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/dictionaries/types";
import { localePath, type Locale } from "@/lib/i18n";

type Photo = { src: string; alt: string };

// Bandeau "Photos — Nos réalisations" affiché en bas des pages services, guides et villes.
export default function RealisationsPhotos({ photos, lang, t }: { photos: Photo[]; lang: Locale; t: Dictionary }) {
  return (
    <section className="bg-creme py-14">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="label-upper text-brun text-[9px] mb-3">{t.photosStrip.kicker}</div>
          <h2 className="text-noir-bois">{t.photosStrip.title}</h2>
          <div className="dore-line mx-auto mt-4" />
        </div>
        {photos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {photos.map((img) => (
              <div key={img.src} className="relative aspect-[3/2] bg-beige overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        )}
        <div className="text-center mt-10">
          <Link
            href={localePath(lang, "/realisations")}
            className="btn btn-primary"
          >
            {t.photosStrip.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
