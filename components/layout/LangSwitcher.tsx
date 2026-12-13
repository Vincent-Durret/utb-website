"use client";

import { usePathname } from "next/navigation";
import { useI18n } from "@/components/i18n/I18nProvider";
import { LOCALES, localePath, splitLocale } from "@/lib/i18n";

// FR · EN · IT : garde la page en cours en changeant seulement la langue.
// Lien <a> (rechargement complet) : la langue du bandeau cookies et de <html> repart de zéro.
export default function LangSwitcher({ className = "" }: { className?: string }) {
  const { lang, t } = useI18n();
  const { path } = splitLocale(usePathname() || "/");

  return (
    <ul aria-label={t.langSwitcher.label} className={`flex items-center gap-1 ${className}`}>
      {LOCALES.map((l, i) => (
        <li key={l} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden="true" className="text-beige-card">·</span>}
          <a
            href={localePath(l, path)}
            hrefLang={l}
            lang={l}
            aria-current={l === lang ? "true" : undefined}
            aria-label={t.langSwitcher.names[l]}
            className={`label-upper px-1 py-1 transition-colors ${
              l === lang ? "text-brun font-bold" : "text-[#635454]/70 hover:text-brun"
            }`}
          >
            {l.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  );
}
