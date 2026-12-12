import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenu")
    .items([
      S.listItem()
        .title("Réalisations")
        .child(S.documentTypeList("realisation").title("Réalisations")),
      S.listItem()
        .title("Actualités")
        .child(S.documentTypeList("actualite").title("Actualités")),
      S.listItem()
        .title("Avis Google")
        .child(S.documentTypeList("avis").title("Avis Google")),
      S.divider(),
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              S.listItem().title("Services").child(S.documentTypeList("service").title("Services")),
              S.listItem().title("Guides").child(S.documentTypeList("guide").title("Guides")),
              S.listItem().title("Villes").child(S.documentTypeList("ville").title("Villes")),
            ])
        ),
    ]);
