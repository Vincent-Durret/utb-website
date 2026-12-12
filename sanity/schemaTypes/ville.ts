import { defineField, defineType } from "sanity";
import { paragraphs, photosArray, seoDescription, slugReadOnly } from "./pageFields";

export default defineType({
  name: "ville",
  title: "Ville",
  type: "document",
  fields: [
    slugReadOnly,
    defineField({
      name: "name",
      title: "Nom de la ville",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "dept",
      title: "Département",
      type: "string",
      description: "Ex. : 06, 83 ou 98 (Monaco).",
      validation: (Rule) => Rule.required(),
    }),
    seoDescription("seoDescription"),
    paragraphs,
    photosArray("photos", "Photos « Nos réalisations »"),
  ],
  preview: { select: { title: "name", subtitle: "dept" } },
});
