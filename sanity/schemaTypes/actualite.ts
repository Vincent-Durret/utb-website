import { defineField, defineType } from "sanity";
import { localeBlocks, localeString, localeText } from "./locale";

export default defineType({
  name: "actualite",
  title: "Actualité",
  type: "document",
  fields: [
    localeString("title", "Titre"),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: { source: "title.fr" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Date de publication",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    }),
    localeText("excerpt", "Résumé", {
      description: "Court texte affiché dans la liste des actualités",
      maxWarning: { max: 300, message: "Le résumé doit rester court (300 caractères maximum)." },
    }),
    defineField({
      name: "coverImage",
      title: "Image principale",
      type: "image",
      options: { hotspot: true },
      fields: [localeString("alt", "Texte alternatif")],
    }),
    localeBlocks("body", "Contenu", { required: false }),
  ],
  preview: {
    select: {
      title: "title.fr",
      date: "publishedAt",
      media: "coverImage",
    },
    prepare({ title, date, media }) {
      return {
        title,
        subtitle: date ? new Date(date).toLocaleDateString("fr-FR") : "Non publié",
        media,
      };
    },
  },
  orderings: [
    {
      title: "Date (récent en premier)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
});
