import { defineArrayMember, defineField } from "sanity";

// Champs communs aux pages éditables (services, guides, villes).

export const slugReadOnly = defineField({
  name: "slug",
  title: "Slug (URL)",
  type: "string",
  description: "Fixé dans le code : ne se modifie pas.",
  readOnly: true,
});

export const seoDescription = (name: string) =>
  defineField({
    name,
    title: "Description SEO",
    type: "text",
    rows: 3,
    description: "Texte affiché par Google sous le titre. Idéalement moins de 160 caractères.",
    validation: (Rule) => Rule.required().max(160).warning("Au-delà de 160 caractères, Google coupe le texte."),
  });

export const paragraphs = defineField({
  name: "intro",
  title: "Texte de la page",
  type: "array",
  description: "Un paragraphe par ligne.",
  of: [defineArrayMember({ type: "text", rows: 4 })],
  validation: (Rule) => Rule.required().min(1),
});

const altField = defineField({
  name: "alt",
  title: "Texte alternatif",
  type: "string",
  description: "Décrit l'image (accessibilité et référencement).",
  validation: (Rule) => Rule.required(),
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
