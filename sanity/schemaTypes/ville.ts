import { defineField, defineType } from "sanity";
import { paragraphs, photosArray, seoDescription, slugReadOnly } from "./pageFields";
import { localeString } from "./locale";

export default defineType({
  name: "ville",
  title: "Ville",
  type: "document",
  fields: [
    slugReadOnly,
    localeString("name", "Nom de la ville", { description: "Forme d'usage dans chaque langue (ex. Nice, Nizza)." }),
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
  preview: { select: { title: "name.fr", subtitle: "dept" } },
});
