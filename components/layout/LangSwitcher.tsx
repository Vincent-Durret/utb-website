"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/components/i18n/I18nProvider";
import { LOCALES, localePath, splitLocale, type Locale } from "@/lib/i18n";

// Choix de la langue : garde la page en cours en changeant seulement la langue.
// Liens <a> (rechargement complet) : la langue du bandeau cookies et de <html> repart de zéro.
//  - "dropdown" (menu desktop) : « FR ▾ », s'ouvre au survol, au clic et au clavier.
//  - "inline" (menu mobile) : FR · EN · IT, pas de survol sur mobile.
export default function LangSwitcher({
  variant = "dropdown",
}: {
  variant?: "dropdown" | "inline";
}) {
  const { lang, t } = useI18n();
  const { path } = splitLocale(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkProps = (l: Locale) => ({
    href: localePath(l, path),
    hrefLang: l,
    lang: l,
    "aria-current": l === lang ? ("true" as const) : undefined,
  });

  if (variant === "inline") {
    return (
      <ul aria-label={t.langSwitcher.label} className="flex items-center gap-1">
        {LOCALES.map((l, i) => (
          <li key={l} className="flex items-center gap-1">
            {i > 0 && (
              <span aria-hidden="true" className="text-beige-card">
                ·
              </span>
            )}
            <a
              {...linkProps(l)}
              aria-label={t.langSwitcher.names[l]}
              className={`label-upper px-1 py-1 transition-colors ${
                l === lang
                  ? "text-brun font-bold"
                  : "text-[#635454]/70 hover:text-brun"
              }`}
            >
              {l.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  const keepOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={keepOpen}
      onMouseLeave={closeSoon}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="lang-dropdown"
        aria-label={`${t.langSwitcher.label} : ${t.langSwitcher.names[lang]}`}
        className="label-upper font-bold text-[#635454] cursor-pointer hover:text-brun transition-colors flex items-center gap-1"
      >
        {lang.toUpperCase()}
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {/* Toujours dans le HTML (liens hreflang lisibles par les moteurs), masqué quand fermé.
          pt-2 plutôt que mt-2 : pas de trou entre le bouton et le menu, le survol ne se perd pas. */}
      <div
        id="lang-dropdown"
        className={`absolute top-full right-0 pt-2 ${open ? "" : "hidden"}`}
      >
        <ul
          aria-label={t.langSwitcher.label}
          className="w-40 bg-creme border border-beige-card shadow-lg rounded-sm py-2"
        >
          {LOCALES.map((l) => {
            const active = l === lang;
            return (
              <li key={l}>
                <a
                  {...linkProps(l)}
                  className={`flex items-center justify-between gap-3 px-4 py-2.5 text-xs transition-colors hover:bg-beige ${
                    active
                      ? "text-brun font-semibold"
                      : "text-noir-bois hover:text-brun"
                  }`}
                >
                  <span className="flex items-baseline gap-2">
                    <span className="label-upper text-[9px] text-muted w-6">
                      {l}
                    </span>
                    {t.langSwitcher.names[l]}
                  </span>
                  {active && (
                    <svg
                      width="12"
                      height="10"
                      viewBox="0 0 12 10"
                      fill="none"
                      aria-hidden="true"
                      className="text-dore"
                    >
                      <path
                        d="M1 5l3.5 3.5L11 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
