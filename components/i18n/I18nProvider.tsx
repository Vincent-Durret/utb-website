"use client";

import { createContext, useContext, useMemo } from "react";
import type { Dictionary } from "@/dictionaries/types";
import { localePath, type Locale } from "@/lib/i18n";

type I18n = { lang: Locale; t: Dictionary; href: (path: string) => string };

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ lang, dict, children }: { lang: Locale; dict: Dictionary; children: React.ReactNode }) {
  const value = useMemo(() => ({ lang, t: dict, href: (path: string) => localePath(lang, path) }), [lang, dict]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Langue, textes et fabrique de liens de la page en cours (composants client). */
export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n doit être utilisé sous <I18nProvider>");
  return ctx;
}
