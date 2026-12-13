import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

// Mentions légales, une version par langue. La version française fait foi.
const note = "text-sm text-brun bg-beige border border-beige-card px-4 py-3 mb-8";

export const LEGAL_META: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: "Mentions légales",
    description: "Découvrez les mentions légales de Univers Terrasses Bois afin de vous renseigner sur notre entreprise de terrasses bois.",
  },
  en: { title: "Legal notice", description: "Legal notice for the Univers Terrasses Bois website: publisher, hosting, intellectual property and cookies." },
  it: { title: "Note legali", description: "Note legali del sito Univers Terrasses Bois: editore, hosting, proprietà intellettuale e cookie." },
};

export default function LegalNoticeContent({ lang }: { lang: Locale }) {
  const href = (path: string) => localePath(lang, path);
  if (lang === "en") {
    return (
      <>
      <p className={note}>This is a translation for information only. The French version is legally binding.</p>

      <h2 className="mb-4">Website publisher</h2>
      <p className="mb-6">
        <strong>Univers Terrasses Bois</strong><br />
        <span data-i18n-skip>1503 Route des Dolines<br />
        06560 Valbonne – Sophia Antipolis</span>, France<br />
        Phone: +33 7 55 62 52 51<br />
        Email: contact@universterrassesbois.fr
      </p>

      <h2 className="mb-4">Hosting</h2>
      <p className="mb-6">
        This website is hosted by <strong>Vercel Inc.</strong><br />
        340 Pine Street, Suite 701, San Francisco, CA 94104, USA
      </p>

      <h2 className="mb-4">Intellectual property</h2>
      <p className="mb-6">
        All content on this website (text, images, logos) is the exclusive property of Univers Terrasses Bois. Any
        reproduction, representation, modification, publication, transmission or distortion of all or part of the site
        is prohibited without the prior written consent of Univers Terrasses Bois.
      </p>

      <h2 className="mb-4">Cookies</h2>
      <p className="mb-6">
        This website uses technical cookies that are necessary for it to work, along with a consent banner
        (tarteaucitron) to manage your preferences. You can change your choices at any time using the cookie icon at the
        bottom left of the screen, or by following the link{" "}
        <a href="#tarteaucitron" className="text-brun underline">
          #tarteaucitron
        </a>
        .
      </p>

      <h2 className="mb-4">Privacy policy</h2>
      <p className="mb-6">
        Personal data collected through the contact form is used only to respond to your requests. For full details
        (purposes, retention period, recipients, how to exercise your rights), please see our{" "}
        <Link href={href("/politique-de-confidentialite")} className="text-brun underline">
          privacy policy
        </Link>
        .
      </p>
      </>
    );
  }
  if (lang === "it") {
    return (
      <>
      <p className={note}>Traduzione a solo scopo informativo. Fa fede la versione francese.</p>

      <h2 className="mb-4">Editore del sito</h2>
      <p className="mb-6">
        <strong>Univers Terrasses Bois</strong><br />
        <span data-i18n-skip>1503 Route des Dolines<br />
        06560 Valbonne – Sophia Antipolis</span>, Francia<br />
        Telefono: +33 7 55 62 52 51<br />
        Email: contact@universterrassesbois.fr
      </p>

      <h2 className="mb-4">Hosting</h2>
      <p className="mb-6">
        Questo sito è ospitato da <strong>Vercel Inc.</strong><br />
        340 Pine Street, Suite 701, San Francisco, CA 94104, USA
      </p>

      <h2 className="mb-4">Proprietà intellettuale</h2>
      <p className="mb-6">
        L&apos;intero contenuto di questo sito (testi, immagini, loghi) è di proprietà esclusiva di Univers Terrasses
        Bois. È vietata qualsiasi riproduzione, rappresentazione, modifica, pubblicazione, trasmissione o alterazione
        di tutto o parte del sito senza il previo consenso scritto di Univers Terrasses Bois.
      </p>

      <h2 className="mb-4">Cookie</h2>
      <p className="mb-6">
        Questo sito utilizza cookie tecnici necessari al suo funzionamento e un banner di consenso (tarteaucitron) per
        gestire le vostre preferenze. Potete modificare le vostre scelte in qualsiasi momento tramite l&apos;icona dei
        cookie in basso a sinistra dello schermo, oppure seguendo il link{" "}
        <a href="#tarteaucitron" className="text-brun underline">
          #tarteaucitron
        </a>
        .
      </p>

      <h2 className="mb-4">Informativa sulla privacy</h2>
      <p className="mb-6">
        I dati personali raccolti tramite il modulo di contatto sono utilizzati unicamente per rispondere alle vostre
        richieste. Per i dettagli (finalità, durata di conservazione, destinatari, esercizio dei vostri diritti),
        consultate la nostra{" "}
        <Link href={href("/politique-de-confidentialite")} className="text-brun underline">
          informativa sulla privacy
        </Link>
        .
      </p>
      </>
    );
  }
  return (
    <>
      <h2 className="mb-4">Éditeur du site</h2>
      <p className="mb-6" data-i18n-skip>
        <strong>Univers Terrasses Bois</strong><br />
        1503 Route des Dolines<br />
        06560 Valbonne – Sophia Antipolis<br />
        Téléphone : 07 55 62 52 51<br />
        Email : contact@universterrassesbois.fr
      </p>

      <h2 className="mb-4">Hébergement</h2>
      <p className="mb-6">
        Ce site est hébergé par <strong>Vercel Inc.</strong><br />
        340 Pine Street, Suite 701, San Francisco, CA 94104, USA
      </p>

      <h2 className="mb-4">Propriété intellectuelle</h2>
      <p className="mb-6">
        L&apos;ensemble du contenu de ce site (textes, images, logos) est la propriété exclusive
        d&apos;Univers Terrasses Bois. Toute reproduction, représentation, modification, publication,
        transmission, dénaturation de tout ou partie du site est interdite sans l&apos;accord écrit
        préalable d&apos;Univers Terrasses Bois.
      </p>

      <h2 className="mb-4">Cookies</h2>
      <p className="mb-6">
        Ce site utilise des cookies techniques nécessaires à son fonctionnement, ainsi qu&apos;un
        bandeau de consentement (tarteaucitron) pour gérer vos préférences. Vous pouvez à tout
        moment modifier vos choix via l&apos;icône cookies en bas à gauche de l&apos;écran, ou en
        suivant le lien{" "}
        <a href="#tarteaucitron" className="text-brun underline">
          #tarteaucitron
        </a>
        .
      </p>

      <h2 className="mb-4">Politique de confidentialité</h2>
      <p className="mb-6">
        Les données personnelles collectées via le formulaire de contact sont utilisées uniquement
        pour répondre à vos demandes. Pour le détail (finalités, durée de conservation, destinataires,
        exercice de vos droits), consultez notre{" "}
        <Link href={href("/politique-de-confidentialite")} className="text-brun underline">
          politique de confidentialité
        </Link>
        .
      </p>
    </>
  );
}
