import { defineType } from "sanity";
import { imageWithAlt, paragraphs, photosArray, seoDescription, slugReadOnly } from "./pageFields";
import { localeString } from "./locale";

export default defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    slugReadOnly,
    localeString("title", "Titre (balise title)"),
    localeString("h1", "Titre de la page (H1)"),
    seoDescription("description"),
    paragraphs,
    imageWithAlt("hero", "Image principale"),
    photosArray("gallery", "Photos « Nos réalisations »"),
  ],
  preview: { select: { title: "h1.fr", subtitle: "slug" } },
});
