import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/dictionaries/types";
import { localePath, type Locale } from "@/lib/i18n";
import { SERVICE_SLUGS } from "@/lib/slugs";

export default function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const href = (path: string) => localePath(lang, path);
  const linkClass = "text-sm text-white/60 hover:text-dore transition-colors";

  return (
    <footer className="bg-noir-footer text-creme">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Image
              src="/images/logo/logo-footer-white.png"
              alt="Univers Terrasses Bois"
              width={200}
              height={88}
              className="h-14 w-auto mb-4"
            />
            <p className="text-white/50 text-sm leading-relaxed">{t.footer.tagline}</p>
          </div>

          {/* Services */}
          <div>
            <div className="label-upper text-dore text-[9px] mb-4">{t.footer.servicesTitle}</div>
            <ul className="space-y-2">
              {SERVICE_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link href={href(`/services/${slug}`)} className={linkClass}>
                    {t.services[slug]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liens */}
          <div>
            <div className="label-upper text-dore text-[9px] mb-4">{t.footer.aboutTitle}</div>
            <ul className="space-y-2">
              {[
                { label: t.nav.realisations, path: "/realisations" },
                { label: t.nav.news, path: "/actualites-bois" },
                { label: t.nav.about, path: "/a-propos" },
                { label: t.footer.contact, path: "/contact" },
                { label: t.footer.legal, path: "/mentions-legales" },
                { label: t.footer.privacy, path: "/politique-de-confidentialite" },
              ].map((l) => (
                <li key={l.path}>
                  <Link href={href(l.path)} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="label-upper text-dore text-[9px] mb-4">{t.footer.contactTitle}</div>
            <address className="not-italic space-y-2 text-sm text-white/60">
              <p data-i18n-skip>1503 Route des Dolines<br />06560 Valbonne – Sophia Antipolis</p>
              <a href="tel:+33755625251" className="block hover:text-dore transition-colors">
                {lang === "fr" ? "07 55 62 52 51" : "+33 7 55 62 52 51"}
              </a>
              <a href="mailto:contact@universterrassesbois.fr" className="block hover:text-dore transition-colors">
                contact@universterrassesbois.fr
              </a>
              <p className="text-white/40 text-sm mt-2">{t.footer.hours}</p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-white/30 text-[11px]">
          <span>© {new Date().getFullYear()} Univers Terrasses Bois — {t.footer.rights}</span>
          <span className="text-dore font-serif tracking-widest text-sm">UTB</span>
          <Link href={href("/mentions-legales")} className="hover:text-white/60 transition-colors">
            {t.footer.legal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
