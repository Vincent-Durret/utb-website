import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Contactez nous pour vos projets",
  description: "Nous sommes à votre disposition pour construire vos terrasses en bois, vos pergolas et vos abris de voiture. Contactez-nous pour un devis.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <div className="bg-beige pt-28 pb-14 text-center">
        <div className="label-upper text-brun text-[9px] mb-3">Parlons de votre projet</div>
        <h1 className="text-noir-bois">Contact</h1>
        <div className="dore-line mx-auto mt-4" />
      </div>

      <section className="bg-creme py-16" aria-labelledby="form-title">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-noir-bois mb-6">Nos coordonnées</h2>
            <div className="space-y-4 text-muted">
              <div>
                <div className="label-upper text-dore text-[9px] mb-1">Adresse</div>
                <p>1503 Route des Dolines<br />06560 Valbonne – Sophia Antipolis</p>
              </div>
              <div>
                <div className="label-upper text-dore text-[9px] mb-1">Téléphone</div>
                <a href="tel:+33755625251" className="hover:text-brun transition-colors">07 55 62 52 51</a>
              </div>
              <div>
                <div className="label-upper text-dore text-[9px] mb-1">Email</div>
                <a href="mailto:contact@universterrassesbois.fr" className="hover:text-brun transition-colors">
                  contact@universterrassesbois.fr
                </a>
              </div>
              <div>
                <div className="label-upper text-dore text-[9px] mb-1">Horaires</div>
                <p>Lundi – Samedi · 8h00 – 19h00</p>
              </div>
            </div>

            <h2 className="text-noir-bois mt-12 mb-6">Zone d&apos;intervention</h2>
            <p className="text-muted mb-4">
              Nous intervenons principalement dans les <strong className="text-dore">Alpes-Maritimes (06)</strong> et
              le <strong className="text-dore">Var (83)</strong> : Menton, Monaco, Nice, St Laurent du Var,
              Cagnes sur Mer, Antibes, Cannes, Mandelieu, Mougins, Fréjus, St Tropez, Sospel,
              Valberg, Vence, Grasse, St Cézaire…
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
