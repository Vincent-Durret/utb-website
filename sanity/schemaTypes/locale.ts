import { defineArrayMember, defineField, type Rule } from "sanity";

// Champs traduits : chaque texte devient un objet { fr, en, it }.
// Le français est obligatoire et sert de repli côté site quand une traduction manque.
// Les traductions sont rangées dans un groupe repliable pour garder l'édition en français simple.

export const LANGS = [
  { id: "fr", title: "Français" },
  { id: "en", title: "English" },
  { id: "it", title: "Italiano" },
] as const;

type Options = {
  description?: string;
  /** Le français est-il obligatoire ? (par défaut : oui) */
  required?: boolean;
  /** Longueur conseillée (avertissement au-delà), pour chaque langue */
  maxWarning?: { max: number; message: string };
};

type LangField = Record<string, unknown>;

function localized(name: string, title: string, field: LangField, { description, required = true, maxWarning }: Options = {}) {
  return defineField({
    name,
    title,
    description,
    type: "object",
    fieldsets: [
      {
        name: "translations",
        title: "Traductions (anglais, italien)",
        options: { collapsible: true, collapsed: true },
      },
    ],
    fields: LANGS.map((lang) =>
      defineField({
        ...(field as object),
        name: lang.id,
        title: lang.title,
        fieldset: lang.id === "fr" ? undefined : "translations",
        validation: (rule: Rule) => {
          const rules: Rule[] = [];
          if (lang.id === "fr" && required) rules.push(rule.required());
          if (maxWarning) rules.push(rule.max(maxWarning.max).warning(maxWarning.message));
          return rules;
        },
      } as Parameters<typeof defineField>[0])
    ),
  });
}

/** Texte court (titre, nom, texte alternatif). */
export const localeString = (name: string, title: string, options?: Options) =>
  localized(name, title, { type: "string" }, options);

/** Texte long sur plusieurs lignes. */
export const localeText = (name: string, title: string, options?: Options & { rows?: number }) =>
  localized(name, title, { type: "text", rows: options?.rows ?? 3 }, options);

/** Liste de paragraphes (un paragraphe par ligne). */
export const localeParagraphs = (name: string, title: string, options?: Options) =>
  localized(name, title, { type: "array", of: [defineArrayMember({ type: "text", rows: 4 })] }, options);

/** Contenu riche (blocs de texte et images), une version par langue. */
export const localeBlocks = (name: string, title: string, options?: Options) =>
  localized(
    name,
    title,
    {
      type: "array",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt", type: "string" }),
            defineField({ name: "caption", title: "Légende", type: "string" }),
          ],
        }),
      ],
    },
    options
  );
