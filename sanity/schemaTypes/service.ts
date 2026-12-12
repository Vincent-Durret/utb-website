import { defineField, defineType } from "sanity";
import { imageWithAlt, paragraphs, photosArray, seoDescription, slugReadOnly } from "./pageFields";

export default defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    slugReadOnly,
    defineField({
      name: "title",
      title: "Titre (balise title)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "h1",
      title: "Titre de la page (H1)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    seoDescription("description"),
    paragraphs,
    imageWithAlt("hero", "Image principale"),
    photosArray("gallery", "Photos « Nos réalisations »"),
  ],
  preview: { select: { title: "h1", subtitle: "slug" } },
});
