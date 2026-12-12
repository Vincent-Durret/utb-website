# Pages services, guides et villes gérées par Sanity — design

Date : 2026-12-12 · Statut : réalisé (2026-12-12)

## Intention

Aujourd'hui, les textes, titres SEO, photos et galeries de 6 services, 3 guides et 12 villes sont écrits dans le code (`SERVICES`, `TYPES_SERVICES`, `VILLES`). Pour changer une phrase ou une photo, il faut modifier le code et redéployer.
On veut les modifier depuis `/studio`, comme les actualités, réalisations et avis qui sont déjà dans Sanity. Les villes ont aussi besoin de textes propres à chacune (aujourd'hui les 12 pages ont presque le même texte, ce qui est faible pour le SEO local).

## Objectifs

- Texte, descriptions SEO, photos et galeries éditables dans Sanity pour les services, les guides et les villes.
- Les pages affichent exactement le même rendu qu'aujourd'hui (aucun changement visuel voulu).
- Une seule liste de slugs dans le code, utilisée par les pages, le sitemap et les redirections (aujourd'hui elle est recopiée à plusieurs endroits).

## Hors périmètre

- Les slugs restent en dur dans le code. Il n'y aura pas de nouvelle ville, ni de service créé ou supprimé : on ne fait qu'éditer des documents existants.
- Le bloc « Processus » (Étude, Mise en place, Livraison) reste dans le code.
- `llms.txt` reste un fichier statique.
- Les URLs ne changent pas, aucune redirection nouvelle.
- Le design des pages ne change pas.

## À éviter

- Perdre un titre ou une description SEO actuels pendant la migration.
- Afficher une page vide si un document Sanity est absent ou incomplet.
- Laisser du contenu en double (code et Sanity) une fois une étape validée.

## Contraintes

- Next.js 16 : lire la doc de `node_modules/next/dist/docs/` avant d'écrire du code Next (consigne du projet `AGENTS.md`). Utiliser `get_sanity_rules` et `search_docs` du MCP Sanity avant d'écrire les schémas.
- Projet Sanity `k1houfoj`, dataset `production`. Le Studio est local (`sanity/schemaTypes`), le schéma s'écrit donc dans le code.
- Même conventions que les schémas existants (`defineType`, `defineField`, libellés en français) et que les pages actualités (ISR, `revalidate = 3600`, `urlFor` pour les images).
- Les réutilisations à garder : `RealisationsPhotos`, `JsonLd` et `lib/jsonld.ts`, `lib/villesPhotos.ts` (photos choisies pour les villes), `SiteChrome`.

## Approches étudiées

- **A. Texte, SEO et photos dans Sanity (choisie).** Tout est éditable depuis le Studio. Coût : migration d'environ 40 images uniques et plus de choses à tester.
- **B. Texte et SEO dans Sanity, photos dans `public/`.** Plus rapide, mais changer une photo oblige à passer par le code.
- **C. Texte seulement.** Le plus léger, mais le moins utile.

L'utilisateur a choisi A.

## Design

### Données (3 types de documents)

- `service` (6 documents) et `guide` (3 documents, correspond à `types_services`) : même structure : `title`, `h1`, `description` (SEO), `intro` (liste de paragraphes), `hero` (image + alt), `gallery` (3 images + alt), `slug` en lecture seule.
- `ville` (12 documents) : `name`, `dept`, `seoDescription`, `intro` (paragraphes, 3 au départ avec le texte actuel), `photos` (3 images + alt), `slug` en lecture seule.
- Chaque document a un identifiant fixe (`service-<slug>`, `guide-<slug>`, `ville-<slug>`), pour que la migration soit rejouable sans créer de doublons.

### Pages

- `services/[slug]`, `types_services/[slug]` et `villes/[slug]` lisent le document par slug (ISR, `revalidate = 3600`).
- `generateStaticParams` utilise une seule liste `lib/slugs.ts` (en dur, selon le choix de l'utilisateur). Si le document manque, la page renvoie `notFound()`.
- Les images viennent de `urlFor`. Le JSON-LD `Service` et `BreadcrumbList` lit les mêmes champs.
- Le sitemap utilise `lib/slugs.ts`.

### Studio

- Un groupe « Pages » dans `sanity/structure.ts` avec les listes Services, Guides et Villes.
- Création et suppression désactivées pour ces trois types (ensemble fixe).

### Migration

- Pour chaque étape, un script (ou le MCP Sanity) envoie les images utilisées dans Sanity, puis crée et publie les documents à partir du contenu actuel du code.
- Ordre : **villes**, puis **services**, puis **guides**. Chaque étape est vérifiée dans le navigateur (rendu identique, images chargées, JSON-LD présent) avant de passer à la suivante, puis le contenu en dur correspondant est supprimé du code.

## Laissé à l'implémenteur

- Format exact des champs de texte (texte simple ou blocs).
- Choix entre script Node avec jeton d'écriture et outils du MCP Sanity pour envoyer images et documents.
- Mécanisme précis pour retirer création et suppression dans le Studio.
- Validation des champs obligatoires (alt des images, longueur de la description SEO).
