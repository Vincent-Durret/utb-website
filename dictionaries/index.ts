import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { fr } from "./fr";
import { it } from "./it";
import type { Dictionary } from "./types";

const DICTIONARIES: Record<Locale, Dictionary> = { fr, en, it };

export const getDictionary = (lang: Locale): Dictionary => DICTIONARIES[lang];
export type { Dictionary } from "./types";
export { fmt } from "./types";
