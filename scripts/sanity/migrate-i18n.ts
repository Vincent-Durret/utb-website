// Migration : les textes Sanity deviennent des objets { fr, en, it } (le texte actuel devient `fr`).
// Usage : pnpm exec sanity exec scripts/sanity/migrate-i18n.ts --with-user-token            (essai à blanc)
//         pnpm exec sanity exec scripts/sanity/migrate-i18n.ts --with-user-token -- --apply (écrit)
// Idempotent : un champ déjà au nouveau format est ignoré. Brouillons compris.
import { getCliClient } from "sanity/cli";

const APPLY = process.argv.includes("--apply");
const client = getCliClient({ apiVersion: "2024-01-01" }).withConfig({ perspective: "raw" });

// Champs texte à convertir, par type. "a[].b" = champ b de chaque élément du tableau a ; "a.b" = champ b de l'objet a.
const FIELDS: Record<string, string[]> = {
  service: ["title", "h1", "description", "intro", "hero.alt", "gallery[].alt"],
  guide: ["title", "h1", "description", "intro", "hero.alt", "gallery[].alt"],
  ville: ["name", "seoDescription", "intro", "photos[].alt"],
  actualite: ["title", "excerpt", "coverImage.alt", "body"],
  realisation: ["title", "description", "images[].alt"],
};

type Doc = Record<string, unknown> & { _id: string; _type: string };
const isLocalized = (v: unknown) => typeof v === "object" && v !== null && !Array.isArray(v) && "fr" in v;
const needsWrap = (v: unknown) => (typeof v === "string" || Array.isArray(v)) && !isLocalized(v);

/** Renvoie les chemins de patch (syntaxe Sanity) et leur nouvelle valeur. */
function plan(doc: Doc): Record<string, unknown> {
  const set: Record<string, unknown> = {};
  for (const field of FIELDS[doc._type] ?? []) {
    const arrayMatch = field.match(/^(\w+)\[\]\.(\w+)$/);
    const objMatch = field.match(/^(\w+)\.(\w+)$/);
    if (arrayMatch) {
      const [, arr, key] = arrayMatch;
      const items = doc[arr];
      if (!Array.isArray(items)) continue;
      for (const item of items as Array<Record<string, unknown>>) {
        if (item?._key && needsWrap(item[key])) set[`${arr}[_key=="${item._key}"].${key}`] = { fr: item[key] };
      }
    } else if (objMatch) {
      const [, obj, key] = objMatch;
      const o = doc[obj] as Record<string, unknown> | undefined;
      if (o && needsWrap(o[key])) set[`${obj}.${key}`] = { fr: o[key] };
    } else if (needsWrap(doc[field])) {
      set[field] = { fr: doc[field] };
    }
  }
  return set;
}

async function main() {
  const docs: Doc[] = await client.fetch(`*[_type in $types]`, { types: Object.keys(FIELDS) });
  const counts: Record<string, { docs: number; fields: number }> = {};
  let tx = client.transaction();
  let pending = 0;
  for (const doc of docs) {
    const set = plan(doc);
    const n = Object.keys(set).length;
    counts[doc._type] ??= { docs: 0, fields: 0 };
    if (!n) continue;
    counts[doc._type].docs++;
    counts[doc._type].fields += n;
    tx = tx.patch(doc._id, (p) => p.set(set));
    pending++;
    if (APPLY && pending >= 20) {
      await tx.commit({ visibility: "async" });
      tx = client.transaction();
      pending = 0;
    }
  }
  if (APPLY && pending) await tx.commit({ visibility: "async" });
  console.log(`${APPLY ? "MIGRATION APPLIQUÉE" : "ESSAI À BLANC (rien n'est écrit)"} — ${docs.length} documents lus`);
  for (const [type, c] of Object.entries(counts)) console.log(`  ${type}: ${c.docs} documents, ${c.fields} champs à convertir`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
