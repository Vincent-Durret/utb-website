// Enregistre les traductions anglaise et italienne (scripts/sanity/translations/*.json) dans Sanity.
// Usage : pnpm exec sanity exec scripts/sanity/apply-translations.ts --with-user-token            (essai à blanc)
//         pnpm exec sanity exec scripts/sanity/apply-translations.ts --with-user-token -- --apply (écrit)
// N'écrit que les champs `en` et `it` : le français n'est jamais modifié. Relançable sans risque.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { getCliClient } from "sanity/cli";

const APPLY = process.argv.includes("--apply");
const client = getCliClient({ apiVersion: "2024-01-01" });
const DIR = join(process.cwd(), "scripts/sanity/translations");
const LANGS = ["en", "it"] as const;
type Lang = (typeof LANGS)[number];
type Pair<T = string> = Record<Lang, T>;
// Documents Sanity bruts : leur forme est vérifiée à l'exécution (erreurs explicites ci-dessous).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Doc = Record<string, any> & { _id: string; _type: string };

const read = <T>(file: string): T => JSON.parse(readFileSync(join(DIR, file), "utf8"));
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Ajoute à `set` les chemins `<path>.en` / `<path>.it` dont la valeur change. */
function put(set: Record<string, unknown>, doc: Doc, path: string, current: Record<string, unknown> | undefined, value: Pair<unknown>) {
  if (!current?.fr) throw new Error(`${doc._id} : ${path}.fr manquant (migration non faite ?)`);
  for (const l of LANGS) if (!same(current[l], value[l])) set[`${path}.${l}`] = value[l];
}

/** Alt des images d'un tableau, par _key. */
function putAlts(set: Record<string, unknown>, doc: Doc, arr: string, alts: Record<string, Pair> | undefined) {
  for (const [key, value] of Object.entries(alts ?? {})) {
    const item = (doc[arr] as Doc[] | undefined)?.find((i) => i._key === key);
    if (!item) throw new Error(`${doc._id} : ${arr}[${key}] introuvable`);
    put(set, doc, `${arr}[_key=="${key}"].alt`, item.alt, value);
  }
}

type PageT = { title: Pair; h1: Pair; description: Pair; intro: Pair<string[]>; heroAlt: Pair; gallery: Record<string, Pair> };
type VilleT = { name: Pair; seoDescription: Pair; intro: Pair<string[]>; photos: Record<string, Pair> };
type ArticleT = { title: Pair; excerpt: Pair; coverAlt: Pair; body: Record<string, Pair<string[]>> };

function planPage(doc: Doc, t: PageT) {
  const set: Record<string, unknown> = {};
  for (const f of ["title", "h1", "description", "intro"] as const) put(set, doc, f, doc[f], t[f]);
  put(set, doc, "hero.alt", doc.hero?.alt, t.heroAlt);
  putAlts(set, doc, "gallery", t.gallery);
  return set;
}

function planVille(doc: Doc, t: VilleT) {
  const set: Record<string, unknown> = {};
  for (const f of ["name", "seoDescription", "intro"] as const) put(set, doc, f, doc[f], t[f]);
  putAlts(set, doc, "photos", t.photos);
  return set;
}

/** Corps d'article : copie du contenu français où seuls les textes des segments sont remplacés (liens et gras conservés). */
function translateBody(doc: Doc, body: Record<string, Pair<string[]>>, lang: Lang) {
  const fr = doc.body?.fr as Doc[] | undefined;
  if (!fr) throw new Error(`${doc._id} : body.fr manquant`);
  const used = new Set<string>();
  const out = fr.map((block) => {
    const t = body[block._key];
    if (block._type !== "block" || !t) return block;
    used.add(block._key);
    const spans = block.children as Doc[];
    if (spans.length !== t[lang].length) throw new Error(`${doc._id} : bloc ${block._key}, ${spans.length} segments en français, ${t[lang].length} en ${lang}`);
    return { ...block, children: spans.map((s, i) => ({ ...s, text: t[lang][i] })) };
  });
  const unknown = Object.keys(body).filter((k) => !used.has(k));
  if (unknown.length) throw new Error(`${doc._id} : blocs absents du français : ${unknown.join(", ")}`);
  return out;
}

function planArticle(doc: Doc, t: ArticleT) {
  const set: Record<string, unknown> = {};
  put(set, doc, "title", doc.title, t.title);
  put(set, doc, "excerpt", doc.excerpt, t.excerpt);
  put(set, doc, "coverImage.alt", doc.coverImage?.alt, t.coverAlt);
  put(set, doc, "body", doc.body, { en: translateBody(doc, t.body, "en"), it: translateBody(doc, t.body, "it") });
  return set;
}

function planRealisation(doc: Doc, phrases: Record<string, Pair>) {
  const set: Record<string, unknown> = {};
  const tr = (fr: string, where: string) => {
    const p = phrases[fr];
    if (!p) throw new Error(`${doc._id} : pas de traduction pour « ${fr} » (${where})`);
    return p;
  };
  put(set, doc, "title", doc.title, tr(doc.title?.fr, "titre"));
  for (const img of (doc.images ?? []) as Doc[]) {
    if (img.alt?.fr) put(set, doc, `images[_key=="${img._key}"].alt`, img.alt, tr(img.alt.fr, `image ${img._key}`));
  }
  return set;
}

async function main() {
  const pages = read<Record<string, PageT>>("pages.json");
  const villes = read<Record<string, VilleT>>("villes.json");
  const articles = read<Record<string, ArticleT>>("actualites.json");
  const { phrases } = read<{ phrases: Record<string, Pair> }>("realisations.json");

  const ids = [...Object.keys(pages), ...Object.keys(villes), ...Object.keys(articles)];
  const docs: Doc[] = await client.fetch(`*[_id in $ids || _type == "realisation"]`, { ids });
  const missing = ids.filter((id) => !docs.some((d) => d._id === id));
  if (missing.length) throw new Error(`Documents introuvables : ${missing.join(", ")}`);

  const counts: Record<string, { docs: number; fields: number }> = {};
  let tx = client.transaction();
  let pending = 0;
  for (const doc of docs) {
    const set =
      doc._type === "realisation" ? planRealisation(doc, phrases)
      : doc._type === "ville" ? planVille(doc, villes[doc._id])
      : doc._type === "actualite" ? planArticle(doc, articles[doc._id])
      : planPage(doc, pages[doc._id]);
    const n = Object.keys(set).length;
    counts[doc._type] ??= { docs: 0, fields: 0 };
    if (!n) continue;
    counts[doc._type].docs++;
    counts[doc._type].fields += n;
    tx = tx.patch(doc._id, (p) => p.set(set));
    if (APPLY && ++pending >= 20) {
      await tx.commit({ visibility: "async" });
      tx = client.transaction();
      pending = 0;
    }
  }
  if (APPLY && pending) await tx.commit({ visibility: "async" });
  console.log(`${APPLY ? "TRADUCTIONS ENREGISTRÉES" : "ESSAI À BLANC (rien n'est écrit)"} — ${docs.length} documents lus`);
  for (const [type, c] of Object.entries(counts)) console.log(`  ${type}: ${c.docs} documents, ${c.fields} champs à écrire`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
