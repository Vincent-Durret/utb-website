# Pages services, guides et villes dans Sanity — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rendre éditables dans Sanity les textes, descriptions SEO et photos des 6 services, 3 guides et 12 villes, sans changer le rendu ni les URLs.

**Architecture:** Trois types de documents Sanity (`service`, `guide`, `ville`) à identifiant fixe, lus par slug dans les pages existantes (ISR). Les slugs restent en dur dans `lib/slugs.ts`. Migration en trois étapes (villes, services, guides), chacune vérifiée dans le navigateur avant de supprimer le contenu en dur correspondant.

**Tech Stack:** Next.js 16 (lire `node_modules/next/dist/docs/` avant d'écrire du code Next), Sanity v5 (`next-sanity`, `@sanity/image-url`), MCP Sanity pour envoyer images et documents, pnpm, Node 24.

**Spec:** `docs/superpowers/specs/2026-12-12-sanity-pages-design.md`

## Global Constraints

- Projet Sanity `k1houfoj`, dataset `production`. Schémas dans `sanity/schemaTypes` (Studio local).
- Slugs en dur, aucun changement d'URL, aucune nouvelle redirection.
- Aucun changement visuel des pages. Le bloc `PROCESSUS` reste dans le code. `llms.txt` reste statique.
- Identifiants de documents fixes : `service-<slug>`, `guide-<slug>`, `ville-<slug>` (création idempotente avec `createOrReplace`).
- Création et suppression désactivées dans le Studio pour ces trois types.
- ISR : `export const revalidate = 3600`, comme les pages actualités.
- Pas de framework de tests dans le projet : la vérification se fait par `pnpm build`, `pnpm exec eslint <fichiers>`, requêtes GROQ et contrôle dans le navigateur d'Orca. Ne pas en ajouter.
- Ne pas commiter sans demande de l'utilisateur. Ne pas toucher `public/images/accueil/icone-1.png` (supprimé hors de ce chantier).
- Les documents doivent être **publiés** (pas en brouillon) : les requêtes lisent le dataset publié.

## Review Focus

- Document absent ou non publié pour un slug valide : la page doit renvoyer `notFound()`, sans erreur 500.
- Galerie ou photos vides : la section « Nos réalisations » ne doit pas s'afficher vide (le bouton vers `/realisations` peut rester).
- Image sans texte alternatif : champ `alt` obligatoire dans le schéma.
- Description SEO trop longue : validation à 160 caractères maximum (avertissement, pas blocage).
- Texte modifié dans Sanity : visible sur le site dans l'heure (ISR), sans redéploiement.

---

### Task 1: Liste unique des slugs

**Files:**
- Create: `lib/slugs.ts`
- Modify: `app/sitemap.ts`, `app/services/[slug]/page.tsx`, `app/types_services/[slug]/page.tsx`, `app/villes/[slug]/page.tsx`

**Interfaces:**
- Produces: `SERVICE_SLUGS: readonly string[]`, `GUIDE_SLUGS: readonly string[]`, `VILLE_SLUGS: readonly string[]` (mêmes valeurs que les clés actuelles de `SERVICES`, `TYPES_SERVICES`, `VILLES`).

- [ ] **Step 1:** Créer `lib/slugs.ts` avec les trois constantes `as const`, valeurs recopiées des clés actuelles.
- [ ] **Step 2:** `app/sitemap.ts` importe ces constantes à la place de ses listes locales.
- [ ] **Step 3:** `generateStaticParams` des trois pages utilise les constantes (les données en dur restent pour l'instant).
- [ ] **Step 4:** Vérifier : `pnpm build` passe, `curl -s localhost:3000/sitemap.xml | grep -c '<loc>'` donne 42.

### Task 2: Schémas Sanity et Studio

**Files:**
- Create: `sanity/schemaTypes/pageFields.ts`, `sanity/schemaTypes/service.ts`, `sanity/schemaTypes/guide.ts`, `sanity/schemaTypes/ville.ts`
- Modify: `sanity/schemaTypes/index.ts`, `sanity/structure.ts`, `sanity.config.ts`

**Interfaces:**
- Produces: types de documents `service`, `guide` (champs : `title` string, `h1` string, `description` text ≤ 160 en avertissement, `intro` array de `text`, `hero` image avec `alt` requis, `gallery` array de 3 images avec `alt` requis, `slug` string en lecture seule) et `ville` (champs : `name` string, `dept` string, `seoDescription` text ≤ 160, `intro` array de `text`, `photos` array de 3 images avec `alt` requis, `slug` string en lecture seule).
- `pageFields.ts` exporte `imageWithAlt` (champ image + `alt`) et `slugReadOnly` (champ `slug` string, `readOnly: true`), réutilisés par les trois types.

- [ ] **Step 1:** Appeler `list_sanity_rules` puis `get_sanity_rules` (règle `schema`) du MCP Sanity et suivre les conventions des schémas existants (`defineType`, `defineField`, libellés français).
- [ ] **Step 2:** Écrire `pageFields.ts` puis les trois schémas. Enregistrer les types dans `index.ts`.
- [ ] **Step 3:** Structure du Studio : groupe « Pages » avec trois listes (Services, Guides, Villes). Dans `sanity.config.ts`, retirer `create` et `delete` pour ces trois types (`document.actions` et `document.newDocumentOptions`, vérifier l'API dans la doc Sanity via `search_docs`).
- [ ] **Step 4:** Vérifier : `pnpm exec eslint sanity sanity.config.ts` sans nouvelle erreur, puis ouvrir `/studio` dans le navigateur d'Orca et constater que le groupe « Pages » existe.

### Task 3: Requêtes de lecture

**Files:**
- Modify: `lib/sanity.queries.ts`

**Interfaces:**
- Consumes: types de documents de la tâche 2.
- Produces: types `PageImage = { asset: SanityImageSource; alt: string }`, `ContentPage = { title: string; h1: string; description: string; intro: string[]; hero: PageImage; gallery: PageImage[] }`, `VilleDoc = { name: string; dept: string; seoDescription: string; intro: string[]; photos: PageImage[] }`, et `getService(slug: string): Promise<ContentPage | null>`, `getGuide(slug: string): Promise<ContentPage | null>`, `getVille(slug: string): Promise<VilleDoc | null>`. Chacune renvoie `null` si Sanity n'est pas configuré ou si le document n'existe pas.

- [ ] **Step 1:** Ajouter les types et les trois fonctions, requêtes GROQ filtrées sur `_type` et `slug == $slug`, projection `{ ..., "hero": hero{asset, alt}, "gallery": gallery[]{asset, alt} }` (même style que `getActualite`).
- [ ] **Step 2:** Vérifier : `pnpm exec tsc --noEmit` sans erreur nouvelle (ignorer les erreurs de `.next/types`).

### Task 4: Migration des villes

**Files:**
- Modify: `app/villes/[slug]/page.tsx`, `components/shared/RealisationsPhotos.tsx`
- Delete (en fin de tâche, après vérification) : `lib/villesPhotos.ts`

**Interfaces:**
- Consumes: `getVille`, `VILLE_SLUGS`, `urlFor`.
- `RealisationsPhotos` ne rend plus la grille quand `photos` est vide (le bouton reste).

- [ ] **Step 1:** Pour chaque ville, envoyer ses 3 images (chemins de `lib/villesPhotos.ts`, fichiers dans `public/`) avec `dataset_assets_upload_from_file`.
- [ ] **Step 2:** Créer et publier les 12 documents `ville-<slug>` avec `name` et `dept` (valeurs de `VILLES`), `seoDescription` (le texte actuel : « Construction de terrasses en bois sur pilotis et pergolas à <nom> (<dept>). Univers Terrasses Bois — devis gratuit en 72h. »), `intro` (les 3 paragraphes actuels, avec le nom de la ville remplacé), `photos` (3 images, alt « Terrasse en bois réalisée près de <nom> — photo N »).
- [ ] **Step 3:** La page lit `getVille(slug)`, renvoie `notFound()` si `null`, construit titre (`Terrasse bois <name> (<dept>)`) et description depuis le document, garde le `canonical`, le fil d'Ariane et la mise en forme actuels.
- [ ] **Step 4:** Vérifier : `curl -s -o /dev/null -w '%{http_code}'` donne 200 pour les 12 pages ; chaque page contient 3 images `/_next/image` répondant 200 ; contrôle visuel de 2 villes dans le navigateur d'Orca ; une URL inconnue (`/villes/xxx`) donne 404.
- [ ] **Step 5:** Après vérification, supprimer `VILLES` et `lib/villesPhotos.ts`. `pnpm build` passe.

### Task 5: Migration des services

**Files:**
- Modify: `app/services/[slug]/page.tsx`

**Interfaces:**
- Consumes: `getService`, `SERVICE_SLUGS`, `ContentPage`.

- [ ] **Step 1:** Envoyer dans Sanity les images utilisées par les 6 services (hero + 3 de galerie chacun ; les chemins sans extension dans `SERVICES` pointent vers des fichiers existants de `public/images/…`, à résoudre un par un) puis créer et publier les 6 documents `service-<slug>` avec le contenu actuel de `SERVICES` (`title`, `h1`, `description`, `intro`, `hero`, `gallery` avec les `alt` actuels).
- [ ] **Step 2:** La page lit `getService(slug)` (`notFound()` si `null`), garde `PROCESSUS`, le JSON-LD `Service` et le fil d'Ariane, avec les images servies par `urlFor`. `RealisationsPhotos` reçoit les photos de la galerie.
- [ ] **Step 3:** Vérifier : 200 pour les 6 URLs, images en 200, rendu identique sur 2 pages dans le navigateur, JSON-LD `Service` présent.
- [ ] **Step 4:** Supprimer `SERVICES` et son type du fichier. `pnpm build` passe.

### Task 6: Migration des guides

**Files:**
- Modify: `app/types_services/[slug]/page.tsx`

**Interfaces:**
- Consumes: `getGuide`, `GUIDE_SLUGS`, `ContentPage`.

- [ ] **Step 1:** Comme la tâche 5, pour les 3 guides (`TYPES_SERVICES`), documents `guide-<slug>`.
- [ ] **Step 2:** La page lit `getGuide(slug)`, garde `PROCESSUS` et le JSON-LD.
- [ ] **Step 3:** Vérifier : 200 pour les 3 URLs, images en 200, rendu identique dans le navigateur.
- [ ] **Step 4:** Supprimer `TYPES_SERVICES` du fichier. `pnpm build` passe.

### Task 7: Contrôle final

**Files:**
- Modify: `docs/superpowers/specs/2026-12-12-sanity-pages-design.md` (statut « réalisé »)

- [ ] **Step 1:** `pnpm build` passe, `pnpm exec eslint` sur les fichiers modifiés sans nouvelle erreur.
- [ ] **Step 2:** Test d'édition de bout en bout : modifier un paragraphe d'une ville dans Sanity (via MCP `patch_documents` puis `publish_documents`), constater le changement sur la page après revalidation, puis remettre le texte d'origine.
- [ ] **Step 3:** Contrôle des 21 pages (statut 200, une seule balise `<h1>`, JSON-LD présent).
- [ ] **Step 4:** Rendre compte à l'utilisateur et demander s'il veut commiter.
