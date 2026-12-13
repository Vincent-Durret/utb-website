import { defineArrayMember, defineField } from "sanity";
import { localeParagraphs, localeString, localeText } from "./locale";

// Champs communs aux pages éditables (services, guides, villes).

export const slugReadOnly = defineField({
  name: "slug",
  title: "Slug (URL)",
  type: "string",
  description: "Fixé dans le code : ne se modifie pas.",
  readOnly: true,
});

export const seoDescription = (name: string) =>
  localeText(name, "Description SEO", {
    description: "Texte affiché par Google sous le titre. Idéalement moins de 160 caractères.",
    maxWarning: { max: 160, message: "Au-delà de 160 caractères, Google coupe le texte." },
  });

export const paragraphs = localeParagraphs("intro", "Texte de la page", { description: "Un paragraphe par ligne." });

const altField = localeString("alt", "Texte alternatif", {
  description: "Décrit l'image (accessibilité et référencement).",
});

export const imageWithAlt = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [altField],
    validation: (Rule) => Rule.required(),
  });

export const photosArray = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [
      defineArrayMember({
        type: "image",
        options: { hotspot: true },
        fields: [altField],
      }),
    ],
    validation: (Rule) => Rule.max(6),
  });
