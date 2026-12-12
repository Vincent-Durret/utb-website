"use client";

import { usePathname } from "next/navigation";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/CookieConsent";

// Habillage du site (nav, footer, cookies). Désactivé sur /studio : Sanity Studio gère son propre écran.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return <>{children}</>;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <CookieConsent />
      <Nav />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
