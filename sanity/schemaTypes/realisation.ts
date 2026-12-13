import { defineField, defineType } from "sanity";
import { localeString, localeText } from "./locale";

export default defineType({
  name: "realisation",
  title: "Réalisation",
  type: "document",
  fields: [
    localeString("title", "Titre"),
    defineField({
      name: "date",
      title: "Date de réalisation",
      type: "date",
    }),
    defineField({
      name: "location",
      title: "Lieu",
      type: "string",
      description: "Ex: Nice, 06",
    }),
    defineField({
      name: "service",
      title: "Type de service",
      type: "string",
      options: {
        list: [
          { title: "Terrasse en bois", value: "terrasses-bois" },
          { title: "Terrasse sur pilotis", value: "sur-pilotis" },
          { title: "Pergola", value: "pergolas" },
          { title: "Abri de voiture", value: "abris-de-voiture" },
          { title: "Terrasse piscine", value: "piscines" },
          { title: "Aménagement extérieur", value: "amenagements" },
          { title: "Toiture teck", value: "teck" },
        ],
      },
    }),
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [localeString("alt", "Texte alternatif", { required: false })],
        },
      ],
      validation: (Rule) => Rule.min(1).error("Ajoutez au moins une photo"),
    }),
    localeText("description", "Description (optionnel)", { required: false }),
  ],
  preview: {
    select: {
      title: "title.fr",
      location: "location",
      media: "images.0",
    },
    prepare({ title, location, media }) {
      return {
        title,
        subtitle: location,
        media,
      };
    },
  },
  orderings: [
    {
      title: "Date (récent en premier)",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
});
