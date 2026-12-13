"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n/I18nProvider";
import { SERVICE_SLUGS } from "@/lib/slugs";

// Contenu de la page 404, dans la langue de l'adresse demandée (not-found.tsx ne reçoit pas la langue en props).
const USEFUL_SERVICES = ["terrasses-en-bois", "terrasses-sur-pilotis", "pergolas", "abris-de-voiture"] as const satisfies readonly (typeof SERVICE_SLUGS)[number][];

export default function NotFoundContent() {
  const { t, href } = useI18n();
  const n = t.notFound;
  const links = [
    ...USEFUL_SERVICES.map((slug) => ({ label: t.services[slug], path: `/services/${slug}` })),
    { label: t.nav.realisations, path: "/realisations" },
    { label: t.nav.news, path: "/actualites-bois" },
  ];

  return (
    <section className="bg-creme min-h-[70vh] pt-36 pb-20 flex items-center">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="label-upper text-brun text-[9px] mb-4">{n.kicker}</div>
        <p
          className="font-serif text-dore leading-none mb-4"
          style={{ fontSize: "clamp(5rem, 4rem + 8vw, 9rem)" }}
          aria-hidden="true"
        >
          404
        </p>
        <h1 className="text-noir-bois">{n.title}</h1>
        <div className="dore-line mx-auto mt-4 mb-6" />
        <p className="text-muted max-w-xl mx-auto">{n.text}</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link href={href("/")} className="btn btn-primary">
            {n.home}
          </Link>
          <Link href={href("/contact")} className="btn btn-outline">
            {n.contact}
          </Link>
        </div>

        <nav aria-label={n.usefulTitle} className="mt-14 pt-8 border-t border-beige-card">
          <p className="label-upper text-brun text-[9px] mb-4">{n.usefulTitle}</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((l) => (
              <li key={l.path}>
                <Link href={href(l.path)} className="text-muted hover:text-dore underline underline-offset-4 transition-colors">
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
