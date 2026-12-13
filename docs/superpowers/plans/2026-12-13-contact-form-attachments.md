# Formulaire de contact avec photos jointes — plan

Spec : `docs/superpowers/specs/2026-12-13-contact-form-attachments-design.md` · Exécution : directe, vérification par `curl`, build et navigateur Orca (pas de framework de tests dans le projet).

1. **Constantes partagées** `lib/contact.ts` : `PROJECT_OPTIONS`, `CONTACT_LIMITS` (6 photos, 4 Mo, 1600 px, qualité 0,8, types JPEG/PNG/WebP). `ProjectSelect` les importe.
2. **Route** `app/api/contact/route.ts` : `POST` multipart, validation, honeypot `website`, envoi Resend, réponses `{ ok }` / `{ ok:false, error }`. Vérif : `curl` sans clé, champs manquants, honeypot, fichier non image, trop de fichiers.
3. **Réduction des photos** `lib/compressImage.ts` (navigateur) et composant `components/contact/PhotoPicker.tsx` (liste, miniatures, retrait, erreurs).
4. **Formulaire** `ContactForm` en composant client : envoi `fetch`, états, `aria-live`, mention RGPD. Vérif : navigateur Orca avec de vraies photos de `public/images/realisations`, taille de la requête < 4 Mo.
5. **Contrôle final** : build, lint des fichiers touchés, variables à renseigner.
