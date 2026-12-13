# Formulaire de contact : envoi par Resend avec photos jointes — design

Date : 2026-12-13 · Statut : approuvé · Taille : changement moyen (un formulaire, une route, un composant)

## Intention

Le formulaire de devis (`components/contact/ContactForm.tsx`) n'envoie rien aujourd'hui : c'est un `<form>` sans action, sans route d'envoi, sans service d'email. Les clients envoient souvent beaucoup de photos de leur terrain, il faut donc leur permettre de les joindre. L'envoi se fait par **Resend** (choix de l'utilisateur) et les demandes arrivent dans la boîte mail de l'entreprise.

## Objectifs

- Le formulaire envoie réellement la demande par email, avec les photos en pièces jointes.
- Un client peut joindre plusieurs photos depuis son téléphone ou son ordinateur sans se soucier de leur poids.
- Retour clair au client : envoi en cours, succès, erreur, avec annonce pour les lecteurs d'écran.

## Hors périmètre

- Pas de stockage des demandes ni des photos (ni Sanity, ni Vercel Blob). Si les limites gênent plus tard, on passera au stockage (approche B étudiée).
- Pas d'envoi d'un accusé de réception par email au client.
- Pas de tableau de bord des demandes.

## À éviter

- Perdre une demande en silence : toute erreur d'envoi doit être visible par le client.
- Dépasser la limite de requête de Vercel (environ 4,5 Mo) : l'envoi échouerait sans message.
- Envoyer des fichiers autres que des images.

## Contraintes

- Vercel : une requête vers une route serveur est limitée à environ 4,5 Mo.
- Resend est le service d'envoi. L'adresse d'envoi doit appartenir à un domaine vérifié chez Resend.
- Next.js 16 : lire la doc de `node_modules/next/dist/docs/` avant d'écrire la route.
- Pas de nouveau service à créer en dehors de Resend. Une seule dépendance ajoutée : le paquet `resend`.

## Approche (choisie : A)

Les photos sont réduites dans le navigateur du client, puis jointes au mail.
Alternatives écartées : **B** (stockage externe + liens dans le mail : service en plus, pas de vraies pièces jointes) et **C** (mélange des deux : trop long à construire pour le besoin).

## Design

**Côté navigateur (`ContactForm` devient un composant client)**
- Champ « Photos de votre projet » (facultatif), `accept="image/jpeg,image/png,image/webp"` (sur iPhone, cela convertit les photos HEIC en JPEG). Maximum **6 photos**.
- Chaque photo est redimensionnée (côté le plus long : 1600 px) et recompressée en JPEG (qualité 0,8) avant l'envoi. Le total envoyé reste sous **4 Mo** ; si ce n'est pas le cas, message clair demandant de retirer une photo.
- Liste des photos choisies avec miniature, nom, poids et bouton « Retirer ».
- Envoi par `fetch` en `FormData` vers `/api/contact`. États : repos, envoi en cours (bouton désactivé), succès, erreur, dans une zone `aria-live`.
- Mention RGPD sous le bouton : usage des données pour répondre à la demande, lien vers les mentions légales.

**Côté serveur (`app/api/contact/route.ts`)**
- Valide les champs obligatoires (prénom, nom, téléphone, ville), le format de l'email s'il est donné, la taille et le type des fichiers (images uniquement, 6 maximum, 4 Mo au total). Refuse sinon avec un message en français.
- Anti-spam : champ « piège » caché (honeypot). S'il est rempli, la route répond succès sans rien envoyer.
- Envoie le mail via Resend : sujet « Demande de devis — {Prénom Nom}, {Ville} », corps texte et HTML avec toutes les informations (contenu échappé), photos en pièces jointes, `replyTo` = l'email du client s'il est fourni.
- Renvoie `{ ok: true }` ou `{ ok: false, error }` avec le code HTTP adapté. Aucune clé n'est exposée au navigateur.

**Configuration (variables d'environnement)**
- `RESEND_API_KEY` : clé Resend (obligatoire).
- `RESEND_FROM` : adresse d'envoi sur un domaine vérifié (par exemple `Univers Terrasses Bois <contact@universterrassesbois.fr>`).
- `RESEND_TO` : adresse qui reçoit les demandes : `contact@universterrassesbois.fr` (boîte mail chez OVH, confirmé par l'utilisateur).
- Domaine : pour envoyer depuis `@universterrassesbois.fr`, le domaine doit être vérifié chez Resend en ajoutant leurs enregistrements DNS (SPF et DKIM) dans la zone DNS chez OVH, sans toucher aux enregistrements MX de la boîte mail. Adresse d'envoi conseillée : `devis@universterrassesbois.fr` (différente de l'adresse qui reçoit, pour éviter qu'un mail « de soi à soi » soit filtré).
- À renseigner dans `.env.local` et dans les variables du projet Vercel.

## Mes choix (à corriger si besoin)

- Limites : 6 photos, 1600 px, qualité 0,8, 4 Mo au total.
- La route de l'API refuse tout autre type que JPEG, PNG ou WebP.
- Pas de limitation du nombre de requêtes par IP pour l'instant (seulement le champ piège) ; à ajouter si du spam arrive.
- Si `RESEND_API_KEY` manque, la route répond une erreur claire (pas de plantage) et l'envoi ne part pas.

## Laissé à l'implémenteur

- Mise en forme exacte du mail HTML et des messages d'erreur.
- Détails de l'interface de la liste de photos (miniatures, accessibilité).
- Algorithme de redimensionnement (canvas) et gestion des orientations EXIF.
