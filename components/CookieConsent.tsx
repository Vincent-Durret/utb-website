"use client";

import Script from "next/script";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Bannière cookies RGPD via tarteaucitron.js
 * Les fichiers sont servis depuis /public/tarteaucitron (copiés au postinstall).
 * La bibliothèque est chargée après l'hydratation, puis initialisée une seule fois (onReady) :
 * un <Script strategy="beforeInteractive"> rendu dans un composant provoque une erreur React en développement.
 *
 * Pour brancher un service (ex. GA4), décommentez / ajoutez dans le script d'init :
 *   tarteaucitron.user.gtagUa = "G-XXXXXXXX";
 *   (tarteaucitron.job = tarteaucitron.job || []).push("gtag");
 */
const TAC_OPTIONS = (privacy: string) => ({
  privacyUrl: privacy,
  bodyPosition: "bottom",
  hashtag: "#tarteaucitron",
  cookieName: "tarteaucitron",
  orientation: "left",
  groupServices: false,
  showDetailsOnClick: true,
  serviceDefaultState: "wait",
  showAlertSmall: false,
  cookieslist: false,
  showIcon: true,
  iconPosition: "BottomLeft",
  adblocker: false,
  DenyAllCta: true,
  AcceptAllCta: true,
  highPrivacy: true,
  alwaysNeedConsent: false,
  handleBrowserDNTRequest: false,
  removeCredit: true,
  moreInfoLink: true,
  useExternalCss: false,
  useExternalJs: false,
  readmoreLink: privacy,
  mandatory: true,
  mandatoryCta: true,
  googleConsentMode: true,
  closePopup: false,
});

export default function CookieConsent({ lang }: { lang: Locale }) {
  const privacy = localePath(lang, "/politique-de-confidentialite");
  return (
    <Script
      src="/tarteaucitron/tarteaucitron.js"
      strategy="afterInteractive"
      onReady={() => {
        const w = window as unknown as { tarteaucitronForceLanguage?: string; tarteaucitron?: { init: (o: object) => void }; __tacInit?: boolean };
        if (w.__tacInit || !w.tarteaucitron) return;
        w.__tacInit = true;
        w.tarteaucitronForceLanguage = lang;
        w.tarteaucitron.init(TAC_OPTIONS(privacy));
      }}
    />
  );
}
