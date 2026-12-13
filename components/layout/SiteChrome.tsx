import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import type { Dictionary } from "@/dictionaries/types";
import type { Locale } from "@/lib/i18n";

// Habillage du site (nav, footer). CookieConsent reste dans le layout serveur (script beforeInteractive).
// Le Studio a son propre layout racine (app/studio/layout.tsx) : il n'est pas concerné.
export default function SiteChrome({ lang, t, children }: { lang: Locale; t: Dictionary; children: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.common.skipLink}
      </a>
      <Nav />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer lang={lang} t={t} />
    </>
  );
}
