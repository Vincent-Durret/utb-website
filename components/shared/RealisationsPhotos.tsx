import Image from "next/image";
import Link from "next/link";

type Photo = { src: string; alt: string };

// Bandeau "Photos — Nos réalisations" affiché en bas des pages services, guides et villes.
export default function RealisationsPhotos({ photos }: { photos: Photo[] }) {
  return (
    <section className="bg-creme py-14">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="label-upper text-brun text-[9px] mb-3">Photos</div>
          <h2 className="text-noir-bois">Nos réalisations</h2>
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
            href="/realisations"
            className="inline-block bg-brun text-creme label-upper px-8 py-4 hover:bg-dore transition-colors"
          >
            Voir toutes nos réalisations
          </Link>
        </div>
      </div>
    </section>
  );
}
