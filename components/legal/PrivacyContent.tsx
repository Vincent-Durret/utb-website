import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

// Politique de confidentialité, une version par langue. La version française fait foi.
const h2 = "text-noir-bois mt-10 mb-3";
const p = "text-muted mb-4";
const ul = "list-disc pl-6 mb-4 space-y-1.5 text-muted";
const note = "text-sm text-brun bg-beige border border-beige-card px-4 py-3 mb-6";

export const PRIVACY_META: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: "Politique de confidentialité",
    description:
      "Comment Univers Terrasses Bois utilise vos données personnelles (formulaire de devis, photos, cookies) et comment exercer vos droits.",
  },
  en: {
    title: "Privacy policy",
    description: "How Univers Terrasses Bois uses your personal data (quote form, photos, cookies) and how to exercise your rights.",
  },
  it: {
    title: "Informativa sulla privacy",
    description:
      "Come Univers Terrasses Bois utilizza i vostri dati personali (modulo di preventivo, foto, cookie) e come esercitare i vostri diritti.",
  },
};

export default function PrivacyContent({ lang }: { lang: Locale }) {
  const href = (path: string) => localePath(lang, path);
  if (lang === "en") {
    return (
      <>
      <p className={p}>
        This page explains what personal data we collect when you use this site, why, how long we keep it and how to
        exercise your rights under the GDPR.
      </p>
      <p className={note}>This is a translation for information only. The French version is legally binding.</p>

      <h2 className={h2}>Who is responsible for your data?</h2>
      <p className={p}>
        <strong>Univers Terrasses Bois</strong>, <span data-i18n-skip>1503 Route des Dolines, 06560 Valbonne – Sophia Antipolis</span>, France.<br />
        Contact: <a href="mailto:contact@universterrassesbois.fr" className="text-brun underline">contact@universterrassesbois.fr</a> ·
        +33 7 55 62 52 51
      </p>

      <h2 className={h2}>What data do we collect?</h2>
      <p className={p}>Only the information you enter in the quote request form:</p>
      <ul className={ul}>
        <li>first name, last name, phone number and town (required);</li>
        <li>email address, project type, message (optional);</li>
        <li>photos of your project (automatically resized in your browser before sending) and PDF documents such as plans (optional).</li>
      </ul>
      <p className={p}>
        Please do not attach files showing identifiable people or information unrelated to your project. We do not
        collect any sensitive data.
      </p>

      <h2 className={h2}>Why, and on what legal basis?</h2>
      <ul className={ul}>
        <li>
          <strong>To respond to your quote request</strong> and contact you: steps taken at your request before entering
          into a contract (Art. 6(1)(b) GDPR).
        </li>
        <li>
          <strong>To manage the resulting business relationship</strong>: the company&apos;s legitimate interest
          (Art. 6(1)(f) GDPR).
        </li>
      </ul>
      <p className={p}>Your data is never sold or used for advertising.</p>

      <h2 className={h2}>Who receives your data?</h2>
      <p className={p}>The Univers Terrasses Bois team and our technical service providers:</p>
      <ul className={ul}>
        <li><strong>Resend</strong>: sends the form message by email (United States);</li>
        <li><strong>OVH</strong>: the mailbox that receives your request;</li>
        <li><strong>Vercel</strong>: website hosting (United States).</li>
      </ul>
      <p className={p}>
        Transfers outside the European Union are covered by the safeguards provided for by the GDPR (standard
        contractual clauses).
      </p>

      <h2 className={h2}>How long do we keep it?</h2>
      <p className={p}>
        Quote requests are kept for <strong>3 years</strong> from our last exchange with you, then deleted. If a project
        goes ahead, contract documents are kept for the periods required by law.
      </p>

      <h2 className={h2}>Cookies</h2>
      <p className={p}>
        This site uses cookies that are strictly necessary for it to work. No analytics or advertising cookies are set
        without your consent. You can change your choices at any time using the cookie icon at the bottom left of the
        screen.
      </p>

      <h2 className={h2}>Your rights</h2>
      <p className={p}>
        You can ask to access, correct or erase your data, restrict or object to its processing, or request its
        portability. Write to us at{" "}
        <a href="mailto:contact@universterrassesbois.fr" className="text-brun underline">contact@universterrassesbois.fr</a>
        ; we reply within one month.
      </p>
      <p className={p}>
        If you believe your rights have not been respected, you can lodge a complaint with the French data protection
        authority, the{" "}
        <a href="https://www.cnil.fr/fr/plaintes" className="text-brun underline" target="_blank" rel="noopener noreferrer">
          CNIL
        </a>
        .
      </p>

      <p className="text-muted text-sm mt-10">
        Last updated: December 2026. See also our <Link href={href("/mentions-legales")} className="text-brun underline">legal notice</Link>.
      </p>
      </>
    );
  }
  if (lang === "it") {
    return (
      <>
      <p className={p}>
        Questa pagina spiega quali dati personali raccogliamo quando utilizzate questo sito, perché, per quanto tempo li
        conserviamo e come esercitare i vostri diritti (GDPR).
      </p>
      <p className={note}>Traduzione a solo scopo informativo. Fa fede la versione francese.</p>

      <h2 className={h2}>Chi è responsabile dei vostri dati?</h2>
      <p className={p}>
        <strong>Univers Terrasses Bois</strong>, <span data-i18n-skip>1503 Route des Dolines, 06560 Valbonne – Sophia Antipolis</span>, Francia.<br />
        Contatto: <a href="mailto:contact@universterrassesbois.fr" className="text-brun underline">contact@universterrassesbois.fr</a> ·
        +33 7 55 62 52 51
      </p>

      <h2 className={h2}>Quali dati raccogliamo?</h2>
      <p className={p}>Solo quelli che inserite nel modulo di richiesta di preventivo:</p>
      <ul className={ul}>
        <li>nome, cognome, telefono e città (obbligatori);</li>
        <li>indirizzo email, tipo di progetto, messaggio (facoltativi);</li>
        <li>foto del vostro progetto (ridotte automaticamente nel browser prima dell&apos;invio) e documenti PDF come planimetrie (facoltativi).</li>
      </ul>
      <p className={p}>
        Vi preghiamo di non allegare file con persone riconoscibili o informazioni non pertinenti al progetto. Non
        raccogliamo alcun dato sensibile.
      </p>

      <h2 className={h2}>Perché, e su quale base giuridica?</h2>
      <ul className={ul}>
        <li>
          <strong>Rispondere alla vostra richiesta di preventivo</strong> e ricontattarvi: misure precontrattuali adottate
          su vostra richiesta (art. 6.1.b del GDPR).
        </li>
        <li>
          <strong>Gestire il rapporto commerciale</strong> che ne deriva: legittimo interesse dell&apos;impresa
          (art. 6.1.f).
        </li>
      </ul>
      <p className={p}>I vostri dati non vengono né venduti né utilizzati a fini pubblicitari.</p>

      <h2 className={h2}>Chi riceve i vostri dati?</h2>
      <p className={p}>La squadra di Univers Terrasses Bois e i nostri fornitori tecnici:</p>
      <ul className={ul}>
        <li><strong>Resend</strong>: invio del messaggio del modulo via email (Stati Uniti);</li>
        <li><strong>OVH</strong>: casella di posta che riceve la vostra richiesta;</li>
        <li><strong>Vercel</strong>: hosting del sito (Stati Uniti).</li>
      </ul>
      <p className={p}>
        I trasferimenti al di fuori dell&apos;Unione europea sono regolati dalle garanzie previste dal GDPR (clausole
        contrattuali tipo).
      </p>

      <h2 className={h2}>Per quanto tempo li conserviamo?</h2>
      <p className={p}>
        Le richieste di preventivo sono conservate per <strong>3 anni</strong> dal nostro ultimo scambio, poi cancellate.
        Se il lavoro viene realizzato, i documenti contrattuali sono conservati per i periodi previsti dalla legge.
      </p>

      <h2 className={h2}>Cookie</h2>
      <p className={p}>
        Il sito utilizza solo cookie strettamente necessari al suo funzionamento. Nessun cookie di statistica o di
        pubblicità viene installato senza il vostro consenso. Potete modificare le vostre scelte in qualsiasi momento
        con l&apos;icona dei cookie in basso a sinistra dello schermo.
      </p>

      <h2 className={h2}>I vostri diritti</h2>
      <p className={p}>
        Potete chiedere l&apos;accesso ai vostri dati, la loro rettifica o cancellazione, la limitazione del trattamento,
        opporvi al trattamento o chiederne la portabilità. Scriveteci a{" "}
        <a href="mailto:contact@universterrassesbois.fr" className="text-brun underline">contact@universterrassesbois.fr</a>
        ; rispondiamo entro un mese.
      </p>
      <p className={p}>
        Se ritenete che i vostri diritti non siano stati rispettati, potete presentare un reclamo all&apos;autorità
        francese per la protezione dei dati, la{" "}
        <a href="https://www.cnil.fr/fr/plaintes" className="text-brun underline" target="_blank" rel="noopener noreferrer">
          CNIL
        </a>
        .
      </p>

      <p className="text-muted text-sm mt-10">
        Ultimo aggiornamento: dicembre 2026. Vedi anche le nostre <Link href={href("/mentions-legales")} className="text-brun underline">note legali</Link>.
      </p>
      </>
    );
  }
  return (
    <>
    <p className={p}>
      Cette page explique quelles données personnelles nous collectons quand vous utilisez ce site, pourquoi, combien
      de temps nous les conservons et comment exercer vos droits (RGPD).
    </p>

    <h2 className={h2}>Qui est responsable de vos données ?</h2>
    <p className={p}>
      <strong>Univers Terrasses Bois</strong>, <span data-i18n-skip>1503 Route des Dolines, 06560 Valbonne – Sophia Antipolis</span>.<br />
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
      Dernière mise à jour : décembre 2026. Voir aussi nos <Link href={href("/mentions-legales")} className="text-brun underline">mentions légales</Link>.
    </p>
    </>
  );
}
