# Site multilingue : anglais et italien — design

Statut : à approuver · Date : 2026-12-13

## Intention
On a demandé à l'entreprise de proposer le site en anglais et en italien. Cible : anglophones et Italiens (Monaco, Sanremo, lac de Côme…) qui possèdent ou achètent un bien sur la Côte d'Azur. L'entreprise n'a pas encore réalisé de chantier en Italie, mais prévoit d'en faire : les textes traduits présentent la Côte d'Azur et Monaco comme zone d'intervention, **sans jamais dire qu'elle n'intervient pas en Italie**. La version italienne invite à la contacter pour un projet en Ligurie ou en Lombardie (« contattateci per valutare il vostro progetto »). Une zone italienne (pages villes, données SEO de zone desservie) sera ajoutée quand les premiers chantiers existeront : hors de ce chantier.

## Objectifs
- Trois langues : français (langue par défaut), anglais, italien.
- **Tout** est traduit : textes écrits dans le code et contenu Sanity (services, guides, villes, actualités, réalisations).
- Le référencement des pages françaises actuelles ne bouge pas.

## Non-objectifs
- Pas d'adresses traduites : `/en/services/terrasses-en-bois`, pas `/en/services/wooden-decks`.
- Pas de détection automatique de la langue du navigateur avec redirection (mauvais pour Google, agaçant pour l'utilisateur). Le sélecteur suffit.
- Les avis Google restent dans leur langue d'origine.
- Pas d'outil de traduction automatique branché sur Sanity.

## Anti-objectifs
- Casser une adresse française existante, ou lui ajouter un préfixe `/fr`.
- Une page anglaise ou italienne qui affiche du français sans le dire (un texte manquant retombe sur le français, mais toutes les traductions sont livrées dès le départ).

## Approches considérées
- **A, des champs par langue dans chaque document Sanity (choisie par l'utilisateur) :** chaque texte devient `{ fr, en, it }`. Le Studio affiche les trois langues côte à côte, le français reste la référence et un texte manquant retombe sur le français. Les images et les adresses sont communes aux trois langues.
- B, un document Sanity par langue : plus lourd à gérer, avec des liens à maintenir entre versions.
- C, tout dans le code : simple, mais on perd l'édition depuis le Studio.

## Comment
- **Routage** (Next 16, guide internationalisation) : toutes les pages passent sous `app/[lang]/…`. Un `proxy.ts` réécrit en interne les adresses sans préfixe vers `/fr/…` ; l'adresse `/fr/…` elle-même redirige (308) vers la version sans préfixe, pour éviter le contenu en double. `/en/…` et `/it/…` sont servies directement. `/studio`, `/api`, les fichiers statiques et `_next` ne passent pas par le routage par langue.
- **Layout** : `app/[lang]/layout.tsx` devient le layout racine, avec `<html lang>` correct. Les pages statiques sont pré-générées pour les trois langues (`generateStaticParams`).
- **Textes du code** : `dictionaries/{fr,en,it}.ts`, typés à partir du français (une clé manquante est une erreur de compilation). Ils sont chargés côté serveur et passés en props aux composants client (menu, formulaire, sélecteur de projet, choix des photos, bannière cookies).
- **Liens** : une fonction `href(lang, path)` ajoute le préfixe sauf en français. Tous les liens internes passent par elle.
- **Sélecteur de langue** dans le menu (FR · EN · IT), qui garde la page en cours.
- **SEO** : `alternates.languages` (hreflang fr, en, it, x-default=fr) sur chaque page ; titres et descriptions traduits ; sitemap avec les trois versions de chaque adresse ; JSON-LD avec `inLanguage` ; `llms.txt` qui mentionne les versions EN et IT.
- **Sanity** : les champs texte deviennent des objets `{ fr, en, it }` (types `localeString` et `localeText` ; pour le corps des actualités, `{ fr, en, it }` de blocs). Les requêtes GROQ sélectionnent la langue avec `coalesce(champ[$lang], champ.fr)`. Les données existantes sont migrées par un script `sanity exec` (l'ancien texte devient `fr`), puis les traductions EN et IT sont écrites par un second script.
- **Formulaire de contact** : messages et erreurs dans la langue de la page (la route reçoit `lang`). Le mail envoyé à l'entreprise reste en français et indique la langue du client.
- **Pages juridiques** : traduites, avec la mention que la version française fait foi.
- **404** : dans la langue de l'adresse demandée.

## Traductions
Rédigées par Claude, avec un vocabulaire de menuiserie extérieure naturel (decking, pergola ; terrazza in legno, pergolato). Noms de lieux dans leur forme d'usage (Nizza, Costa Azzurra ; Nice, French Riviera). Une relecture par une personne de langue maternelle est conseillée, surtout pour les pages juridiques.

## Laissé au constructeur
Le découpage exact des clés du dictionnaire, la forme du sélecteur de langue (dans le style des boutons existants), l'ordre des migrations Sanity.
