import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment Univers Terrasses Bois utilise vos données personnelles (formulaire de devis, photos, cookies) et comment exercer vos droits.",
  alternates: { canonical: "/politique-de-confidentialite" },
};

const h2 = "text-noir-bois mt-10 mb-3";
const p = "text-muted mb-4";
const ul = "list-disc pl-6 mb-4 space-y-1.5 text-muted";

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Politique de confidentialité", path: "/politique-de-confidentialite" },
        ])}
      />
      <div className="bg-creme min-h-screen pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-noir-bois mb-2">Politique de confidentialité</h1>
          <div className="dore-line mb-8" />
          <p className={p}>
            Cette page explique quelles données personnelles nous collectons quand vous utilisez ce site, pourquoi, combien
            de temps nous les conservons et comment exercer vos droits (RGPD).
          </p>

          <h2 className={h2}>Qui est responsable de vos données ?</h2>
          <p className={p}>
            <strong>Univers Terrasses Bois</strong>, 1503 Route des Dolines, 06560 Valbonne – Sophia Antipolis.<br />
            Contact : <a href="mailto:contact@universterrassesbois.fr" className="text-brun underline">contact@universterrassesbois.fr</a> ·
            07 55 62 52 51
          </p>

          <h2 className={h2}>Quelles données collectons-nous ?</h2>
          <p className={p}>Uniquement celles que vous saisissez dans le formulaire de demande de devis :</p>
          <ul className={ul}>
            <li>prénom, nom, téléphone et ville (obligatoires) ;</li>
            <li>adresse email, type de projet, message (facultatifs) ;</li>
            <li>photos de votre projet (réduites automatiquement dans votre navigateur avant l&apos;envoi) et documents PDF comme des plans (facultatif).</li>
          </ul>
          <p className={p}>
            Merci de ne pas joindre de fichiers contenant des personnes reconnaissables ou des informations sans rapport avec votre projet. Nous ne collectons
            aucune donnée sensible.
          </p>

          <h2 className={h2}>Pourquoi, et sur quelle base légale ?</h2>
          <ul className={ul}>
            <li>
              <strong>Répondre à votre demande de devis</strong> et vous recontacter : mesures précontractuelles prises à
              votre demande (art. 6.1.b du RGPD).
            </li>
            <li>
              <strong>Suivre la relation commerciale</strong> qui en découle : intérêt légitime de l&apos;entreprise
              (art. 6.1.f).
            </li>
          </ul>
          <p className={p}>Vos données ne sont ni vendues, ni utilisées pour de la publicité.</p>

          <h2 className={h2}>Qui reçoit vos données ?</h2>
          <p className={p}>L&apos;équipe d&apos;Univers Terrasses Bois, ainsi que nos prestataires techniques :</p>
          <ul className={ul}>
            <li><strong>Resend</strong> : envoi du message du formulaire par email (États-Unis) ;</li>
            <li><strong>OVH</strong> : messagerie qui reçoit votre demande ;</li>
            <li><strong>Vercel</strong> : hébergement du site (États-Unis).</li>
          </ul>
          <p className={p}>
            Les transferts hors Union européenne sont encadrés par les garanties prévues par le RGPD (clauses contractuelles
            types).
          </p>

          <h2 className={h2}>Combien de temps les conservons-nous ?</h2>
          <p className={p}>
            Les demandes de devis sont conservées <strong>3 ans</strong> à compter de notre dernier échange avec vous, puis
            supprimées. Si un chantier est réalisé, les documents liés au contrat sont conservés pendant les durées
            légales.
          </p>

          <h2 className={h2}>Cookies</h2>
          <p className={p}>
            Le site utilise des cookies strictement nécessaires à son fonctionnement. Aucun cookie de mesure d&apos;audience
            ou de publicité n&apos;est déposé sans votre accord. Vous pouvez modifier vos choix à tout moment avec l&apos;icône
            cookies en bas à gauche de l&apos;écran.
          </p>

          <h2 className={h2}>Vos droits</h2>
          <p className={p}>
            Vous pouvez demander l&apos;accès à vos données, leur rectification, leur effacement, la limitation de leur
            traitement, vous y opposer, ou demander leur portabilité. Écrivez-nous à{" "}
            <a href="mailto:contact@universterrassesbois.fr" className="text-brun underline">contact@universterrassesbois.fr</a>
            ; nous répondons dans un délai d&apos;un mois.
          </p>
          <p className={p}>
            Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la{" "}
            <a href="https://www.cnil.fr/fr/plaintes" className="text-brun underline" target="_blank" rel="noopener noreferrer">
              CNIL
            </a>
            .
          </p>

          <p className="text-muted text-sm mt-10">
            Dernière mise à jour : décembre 2026. Voir aussi nos <Link href="/mentions-legales" className="text-brun underline">mentions légales</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
