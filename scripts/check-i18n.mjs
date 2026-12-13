// Contrôles du site multilingue. Usage : node scripts/check-i18n.mjs [BASE]
// Nécessite un serveur lancé (par défaut http://localhost:3000). Sort avec le code 1 si un contrôle échoue.

const BASE = process.argv[2] || process.env.BASE || "http://localhost:3000";
let failed = 0;
let passed = 0;

function check(name, ok, detail = "") {
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? "✓" : "✗"} ${name}${ok || !detail ? "" : `  → ${detail}`}`);
}

async function get(path, opts = {}) {
  const res = await fetch(BASE + path, { redirect: "manual", ...opts });
  const type = res.headers.get("content-type") ?? "";
  const body = /text|json|xml/.test(type)
    ? await res.text()
    : "";
  return { status: res.status, location: res.headers.get("location"), body };
}

const htmlLang = (body) => body.match(/<html[^>]*\slang="([^"]+)"/)?.[1];

// ── Tâche 1 : routage ─────────────────────────────────────────────────────────
async function routing() {
  for (const [path, lang] of [["/", "fr"], ["/en", "en"], ["/it", "it"], ["/contact", "fr"]]) {
    const r = await get(path);
    check(`${path} → 200, lang=${lang}`, r.status === 200 && htmlLang(r.body) === lang, `${r.status} lang=${htmlLang(r.body)}`);
  }
  for (const path of ["/en/villes/nice", "/it/services/pergolas", "/en/contact", "/it/types_services/terrasses-bois", "/villes/nice"]) {
    const r = await get(path);
    check(`${path} → 200`, r.status === 200, String(r.status));
  }
  {
    const r = await get("/fr/contact");
    check("/fr/contact → 308 vers /contact", r.status === 308 && new URL(r.location, BASE).pathname === "/contact", `${r.status} ${r.location}`);
    const r2 = await get("/fr");
    check("/fr → 308 vers /", r2.status === 308 && new URL(r2.location, BASE).pathname === "/", `${r2.status} ${r2.location}`);
  }
  {
    const r = await get("/devis");
    check("/devis → redirection vers /contact", [301, 307, 308].includes(r.status) && r.location?.endsWith("/contact"), `${r.status} ${r.location}`);
  }
  for (const path of ["/xyz", "/en/xyz", "/de", "/en/villes/paris", "/it/services/inconnu"]) {
    const r = await get(path);
    check(`${path} → 404`, r.status === 404, String(r.status));
  }
  {
    const r = await get("/studio");
    check("/studio → 200 sans menu du site", r.status === 200 && !r.body.includes('aria-label="Navigation principale"'), String(r.status));
  }
  for (const path of ["/sitemap.xml", "/robots.txt", "/llms.txt"]) {
    const r = await get(path);
    check(`${path} → 200`, r.status === 200, String(r.status));
  }
  {
    const r = await get("/api/contact", { method: "POST", body: new FormData() });
    let json = null;
    try { json = JSON.parse(r.body); } catch {}
    check("POST /api/contact vide → 400 JSON", r.status === 400 && json?.ok === false, `${r.status} ${r.body.slice(0, 80)}`);
  }
}

// Liens internes sans préfixe de langue dans un morceau de HTML (pour une page EN ou IT).
export function unprefixedLinks(html, lang) {
  const out = [];
  for (const tag of html.match(/<a\b[^>]*>/g) || []) {
    if (/hreflang=/i.test(tag)) continue; // liens du sélecteur de langue
    const href = tag.match(/href="([^"]+)"/)?.[1];
    if (!href || !href.startsWith("/") || href.startsWith("//")) continue;
    if (/\.[a-z0-9]+($|[?#])/i.test(href) || href.startsWith("/studio")) continue;
    if (href === `/${lang}` || href.startsWith(`/${lang}/`) || href.startsWith(`/${lang}#`)) continue;
    out.push(href);
  }
  return out;
}

const section = (html, tag) => (html.match(new RegExp(`<${tag}\\b[\\s\\S]*?</${tag}>`, "g")) || []).join("");
const anchor = (html, attrs) =>
  (html.match(/<a\b[^>]*>/g) || []).some((t) => Object.entries(attrs).every(([k, v]) => new RegExp(`${k}="${v}"`, "i").test(t)));

// ── Tâche 2 : chrome (menu, pied de page, sélecteur, métadonnées) ─────────────
async function chrome() {
  const en = await get("/en");
  const title = en.body.match(/<title>([^<]*)/)?.[1] ?? "";
  check("/en : titre traduit", title && !title.includes("Pose de terrasses"), title);
  check("/en : menu vers /en/contact", en.body.includes('href="/en/contact"'));
  for (const lang of ["en", "it"]) {
    const r = await get(`/${lang}/contact`);
    const bad = unprefixedLinks(section(r.body, "nav") + section(r.body, "footer"), lang);
    check(`/${lang}/contact : liens du menu et du pied de page préfixés`, bad.length === 0, bad.slice(0, 5).join(" "));
  }
  const it = await get("/it/contact");
  check("/it/contact : sélecteur → FR /contact", anchor(it.body, { hreflang: "fr", href: "/contact" }));
  check("/it/contact : sélecteur → EN /en/contact", anchor(it.body, { hreflang: "en", href: "/en/contact" }));
  for (const path of ["/", "/en/villes/nice"]) {
    const r = await get(path);
    const it = /<link[^>]*rel="alternate"[^>]*hrefLang="it"[^>]*href="https:\/\/www\.universterrassesbois\.fr\/it/i.test(r.body);
    const xd = /<link[^>]*rel="alternate"[^>]*hrefLang="x-default"/i.test(r.body);
    check(`${path} : hreflang it et x-default`, it && xd);
  }
  // La langue de tarteaucitron est réglée dans le navigateur (CookieConsent, onReady) : on vérifie ici
  // que le script est chargé et que le composant reçoit la langue ; le rendu se vérifie dans le navigateur.
  check("/en : bannière cookies (script + langue en)", en.body.includes("/tarteaucitron/tarteaucitron.js") && /\\"lang\\":\\"en\\"/.test(en.body));
  check("/en : <html lang> et og:locale en_GB", htmlLang(en.body) === "en" && en.body.includes('content="en_GB"'));
}

// Mots français dans le texte visible d'une page (hors scripts, styles et zones data-i18n-skip :
// avis Google, adresse postale). Sert à repérer un texte oublié sur une page EN ou IT.
const FRENCH = /(?<![\p{L}-])(votre|vos|nous|des|les|pour|avec|devis|réalisations|terrasses en bois|découvrir|à propos)(?![\p{L}-])/giu;
export function frenchMarkers(html) {
  let text = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<title\b[\s\S]*?<\/title>/gi, " ");
  let prev;
  do {
    prev = text;
    text = text.replace(/<(\w+)\b[^>]*data-i18n-skip[^>]*>[\s\S]*?<\/\1>/i, " ");
  } while (text !== prev);
  // Attributs lisibles : alt, aria-label, placeholder, title
  const attrs = [...text.matchAll(/\s(?:alt|aria-label|placeholder|title)="([^"]*)"/g)].map((m) => m[1]).join(" ");
  text = text.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ") + " " + attrs;
  const found = new Set();
  for (const m of text.matchAll(FRENCH)) found.add(m[1].toLowerCase());
  return [...found];
}

async function noFrench(path) {
  const r = await get(path);
  const words = r.status === 200 ? frenchMarkers(r.body) : ["(statut " + r.status + ")"];
  check(`${path} : pas de texte français`, words.length === 0, words.join(", "));
}

// ── Tâche 3 : page d'accueil ──────────────────────────────────────────────────
async function home() {
  await noFrench("/en");
  await noFrench("/it");
  const r = await get("/en");
  const faq = (r.body.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || []).find((s) => s.includes("FAQPage"));
  check("/en : FAQ JSON-LD en anglais", faq && !/Quel|Combien|Pourquoi/.test(faq), faq ? faq.slice(0, 120) : "absente");
}

async function postContact(fields) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.append(k, v);
  const r = await get("/api/contact", { method: "POST", body: fd });
  try { return JSON.parse(r.body); } catch { return { error: r.body.slice(0, 80) }; }
}

// ── Tâche 4 : pages fixes et formulaire ───────────────────────────────────────
const FIXED_PAGES = ["/a-propos", "/nos-services", "/contact", "/mentions-legales", "/politique-de-confidentialite"];
async function pages() {
  for (const lang of ["en", "it"]) {
    for (const p of FIXED_PAGES) await noFrench(`/${lang}${p}`);
    // Pages listes à contenu Sanity : seuls les textes de l'interface sont contrôlés ici (contenu : tâche 7)
    const real = await get(`/${lang}/realisations`);
    check(`/${lang}/realisations : interface traduite`, !/Tout voir|Votre intérieur au grand air|plein écran/.test(real.body));
    const news = await get(`/${lang}/actualites-bois`);
    check(`/${lang}/actualites-bois : interface traduite`, !/Lire la suite|Actualités bois|Aucune actualité/.test(news.body));
    const nf = await get(`/${lang}/xyz`);
    check(`/${lang}/xyz : 404 traduite`, nf.status === 404 && !/Cette page est introuvable|Retour à l/.test(nf.body));
  }
  const it404 = await get("/it/xyz");
  check("/it/xyz : texte italien", /Pagina non trovata/.test(it404.body));
  const legal = await get("/it/mentions-legales");
  check("/it/mentions-legales : « Fa fede la versione francese »", legal.body.includes("Fa fede la versione francese"));
  const legalEn = await get("/en/politique-de-confidentialite");
  check("/en/politique-de-confidentialite : version française fait foi", legalEn.body.includes("The French version is legally binding"));
  const itErr = await postContact({ lang: "it" });
  check("API lang=it sans champ → erreur en italien", /nome|telefono/i.test(itErr.error ?? ""), itErr.error);
  const enErr = await postContact({ lang: "en", prenom: "a", nom: "b", telephone: "1", ville: "c", email: "zzz" });
  check("API lang=en email invalide → erreur en anglais", /email address/i.test(enErr.error ?? ""), enErr.error);
  const frErr = await postContact({});
  check("API sans lang → erreur en français", /prénom/.test(frErr.error ?? ""), frErr.error);
  const form = await get("/it/contact");
  check("/it/contact : champ caché lang=it", /name="lang"[^>]*value="it"|value="it"[^>]*name="lang"/.test(form.body));
}

// ── Tâche 5 : pages à contenu Sanity (interface traduite, contenu lu dans la bonne langue ou en repli) ──
async function sanityPages() {
  const news = await get("/actualites-bois");
  const firstSlug = news.body.match(/href="\/actualites-bois\/([^"]+)"/)?.[1];
  check("un article existe", Boolean(firstSlug));
  for (const lang of ["en", "it"]) {
    for (const path of ["/services/pergolas", "/types_services/terrasses-bois", "/villes/nice", `/actualites-bois/${firstSlug}`]) {
      const r = await get(`/${lang}${path}`);
      const h1 = r.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "").trim();
      const ui = /Notre processus|Les étapes clés|Comment ça se passe|Intervention locale|Toutes les actualités|>Nos services</.test(r.body);
      check(`/${lang}${path} : 200, titre présent, interface traduite`, r.status === 200 && Boolean(h1) && !ui, `${r.status} h1=${h1}`);
      const hl = /<link[^>]*rel="alternate"[^>]*hrefLang="x-default"/i.test(r.body);
      check(`/${lang}${path} : hreflang`, hl);
    }
  }
}

// ── Tâche 7 : contenu Sanity traduit ──────────────────────────────────────────
const SERVICE_SLUGS = ["terrasses-en-bois", "terrasses-sur-pilotis", "terrasses-piscines-jardins", "pergolas", "amenagements-exterieurs", "abris-de-voiture"];
const GUIDE_SLUGS = ["terrasses-bois", "terrasses-bois-sur-pilotis", "abris-voitures-pergolas"];
const VILLE_SLUGS = ["nice", "antibes", "cannes", "grasse", "mandelieu", "monaco", "mougins", "pegomas", "vence", "fayence", "frejus", "la-gaude"];
async function translations() {
  const news = await get("/actualites-bois");
  const articles = [...new Set([...news.body.matchAll(/href="\/actualites-bois\/([^"]+)"/g)].map((m) => m[1]))];
  check("15 articles listés", articles.length === 15, String(articles.length));
  const paths = [
    ...SERVICE_SLUGS.map((s) => `/services/${s}`),
    ...GUIDE_SLUGS.map((s) => `/types_services/${s}`),
    ...VILLE_SLUGS.map((s) => `/villes/${s}`),
    ...articles.map((s) => `/actualites-bois/${s}`),
    "/actualites-bois",
    "/realisations",
    "",
  ];
  for (const lang of ["en", "it"]) for (const p of paths) await noFrench(`/${lang}${p}`);
  const it = await get("/it/villes/nice");
  check("/it/villes/nice : titre « Nizza »", /<h1[^>]*>[^<]*Nizza/.test(it.body));
  for (const lang of ["en", "it"]) {
    for (const a of articles) {
      const r = await get(`/${lang}/actualites-bois/${a}`);
      const art = section(r.body, "article");
      const bad = unprefixedLinks(art, lang);
      const broken = [];
      for (const href of [...art.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)].map((m) => m[1])) {
        const res = await fetch(BASE + href, { redirect: "follow" });
        if (res.status !== 200 || !new URL(res.url).pathname.startsWith(`/${lang}`)) broken.push(`${href}→${res.status} ${new URL(res.url).pathname}`);
      }
      check(`/${lang}/actualites-bois/${a} : liens du contenu valides et dans la langue`, !bad.length && !broken.length, [...bad, ...broken].join(" "));
    }
  }
}

// ── Tâche 8 : référencement multilingue ──────────────────────────────────────
async function seo() {
  // Sélecteur de langue en chargement direct (le chemin interne des pages FR est /fr/…)
  for (const [page, want] of [["/a-propos", { fr: "/a-propos", en: "/en/a-propos", it: "/it/a-propos" }], ["/it/contact", { fr: "/contact", en: "/en/contact", it: "/it/contact" }], ["/", { fr: "/", en: "/en", it: "/it" }]]) {
    const body = (await get(page)).body;
    for (const [l, href] of Object.entries(want)) {
      const got = body.match(new RegExp(`href="([^"]*)" hrefLang="${l}"`))?.[1];
      check(`${page} : sélecteur ${l.toUpperCase()} → ${href}`, got === href, String(got));
    }
  }

  const xml = (await get("/sitemap.xml")).body;
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const fr = locs.filter((p) => !/^\/(en|it)(\/|$)/.test(p));
  check("sitemap : 43 adresses françaises", fr.length === 43, String(fr.length));
  check("sitemap : 3 versions de chaque adresse", locs.length === fr.length * 3, `${locs.length} pour ${fr.length}`);
  const alt = (xml.match(/<xhtml:link rel="alternate" hreflang="(fr|en|it|x-default)"/g) || []).length;
  check("sitemap : liens hreflang fr/en/it/x-default", alt === locs.length * 4, `${alt} pour ${locs.length} entrées`);

  const ld = (body) => [...body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("");
  const itNice = ld((await get("/it/villes/nice")).body);
  check("JSON-LD /it/villes/nice : inLanguage it", itNice.includes('"inLanguage":"it"'));
  check("JSON-LD /it/villes/nice : site en italien", /"url":"[^"]+\/it"/.test(itNice));
  const enArt = ld((await get("/en/actualites-bois/les-essences-de-bois")).body);
  check("JSON-LD article EN : inLanguage en", enArt.includes('"@type":"Article"') && enArt.includes('"inLanguage":"en"'));
  const frHome = ld((await get("/")).body);
  check("JSON-LD accueil FR : inLanguage fr", frHome.includes('"inLanguage":"fr"'));

  const llms = (await get("/llms.txt")).body;
  check("llms.txt : versions /en et /it", /universterrassesbois\.fr\/en\b/.test(llms) && /universterrassesbois\.fr\/it\b/.test(llms));

  // Balayage : toutes les adresses EN et IT du sitemap
  for (const p of locs.filter((p) => /^\/(en|it)(\/|$)/.test(p))) {
    const lang = p.slice(1, 3);
    const r = await get(p);
    const bad = unprefixedLinks(r.body, lang);
    const fm = frenchMarkers(r.body);
    check(`balayage ${p}`, r.status === 200 && !bad.length && !fm.length, `${r.status} ${bad.slice(0, 3).join(" ")} ${fm.slice(0, 4).join(", ")}`);
  }
}

const groups = { routing, chrome, home, pages, sanityPages, translations, seo };
const only = process.argv[3];
for (const [name, fn] of Object.entries(groups)) {
  if (only && only !== name) continue;
  console.log(`\n# ${name}`);
  await fn();
}
console.log(`\n${passed} OK, ${failed} en échec`);
process.exit(failed ? 1 : 0);
