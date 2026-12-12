import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};

const LIENS = [
  { label: "Terrasses en bois", href: "/services/terrasses-en-bois" },
  { label: "Terrasses sur pilotis", href: "/services/terrasses-sur-pilotis" },
  { label: "Pergolas", href: "/services/pergolas" },
  { label: "Abris de voiture", href: "/services/abris-de-voiture" },
  { label: "Nos réalisations", href: "/realisations" },
  { label: "Actualités", href: "/actualites-bois" },
];

export default function NotFound() {
  return (
    <section className="bg-creme min-h-[70vh] pt-36 pb-20 flex items-center">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="label-upper text-brun text-[9px] mb-4">Erreur 404</div>
        <p
          className="font-serif text-dore leading-none mb-4"
          style={{ fontSize: "clamp(5rem, 4rem + 8vw, 9rem)" }}
          aria-hidden="true"
        >
          404
        </p>
        <h1 className="text-noir-bois">Cette page est introuvable</h1>
        <div className="dore-line mx-auto mt-4 mb-6" />
        <p className="text-muted max-w-xl mx-auto">
          La page que vous cherchez n&apos;existe plus, a changé d&apos;adresse ou n&apos;a jamais existé.
          Revenez à l&apos;accueil ou découvrez nos réalisations de terrasses et pergolas en bois.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link
            href="/"
            className="btn btn-primary"
          >
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/contact"
            className="btn btn-outline"
          >
            Nous contacter
          </Link>
        </div>

        <nav aria-label="Pages utiles" className="mt-14 pt-8 border-t border-beige-card">
          <p className="label-upper text-brun text-[9px] mb-4">Pages utiles</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LIENS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted hover:text-dore underline underline-offset-4 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
