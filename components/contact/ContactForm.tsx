"use client";

import { useState, type FormEvent } from "react";
import ProjectSelect from "@/components/contact/ProjectSelect";
import PhotoPicker from "@/components/contact/PhotoPicker";

const fieldClass =
  "w-full border border-beige-card bg-white px-4 py-3 text-noir-bois focus:outline-none focus:border-dore transition-colors";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setStatus("sending");
    setError("");
    const data = new FormData(form);
    photos.forEach((file) => data.append("photos", file, file.name));

    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      const json = (await res.json().catch(() => null)) as { ok: boolean; error?: string } | null;
      if (res.ok && json?.ok) {
        setStatus("success");
        return;
      }
      setError(json?.error ?? "L'envoi a échoué. Merci de réessayer ou de nous appeler au 07 55 62 52 51.");
    } catch {
      setError("Connexion impossible. Vérifiez votre réseau, puis réessayez ou appelez-nous au 07 55 62 52 51.");
    }
    setStatus("error");
  }

  function sendAnother() {
    setPhotos([]);
    setFormKey((k) => k + 1);
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div role="status" className="bg-beige border border-beige-card p-8 text-center">
        <div className="label-upper text-dore text-[9px] mb-3">Demande envoyée</div>
        <h2 id="form-title" className="text-noir-bois mb-3">Merci pour votre demande</h2>
        <p className="text-muted mb-6">
          Nous revenons vers vous avec une étude personnalisée sous 72h. Pour un projet urgent, appelez-nous au 07 55 62 52 51.
        </p>
        <button type="button" onClick={sendAnother} className="btn btn-outline">
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="label-upper text-brun text-[9px] mb-3">Gratuit & sans engagement</div>
      <h2 id="form-title" className="text-noir-bois mb-2">Demandez votre devis</h2>
      <p className="text-muted mb-8">Étude personnalisée remise en 72h.</p>

      <form key={formKey} className="space-y-5" onSubmit={handleSubmit} aria-label="Demande de devis gratuit">
        {/* Champ piège anti-spam : invisible pour les humains */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Ne pas remplir</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <p className="text-muted text-xs">
          Les champs marqués d&apos;un <span aria-label="astérisque, champ obligatoire">*</span> sont obligatoires.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="prenom" className="label-upper text-[9px] text-brun block mb-1.5">
              Prénom <span aria-hidden="true">*</span>
              <span className="sr-only">(obligatoire)</span>
            </label>
            <input
              id="prenom"
              name="prenom"
              type="text"
              required
              autoComplete="given-name"
              className={fieldClass}
              placeholder="Jean"
            />
          </div>
          <div>
            <label htmlFor="nom" className="label-upper text-[9px] text-brun block mb-1.5">
              Nom <span aria-hidden="true">*</span>
              <span className="sr-only">(obligatoire)</span>
            </label>
            <input
              id="nom"
              name="nom"
              type="text"
              required
              autoComplete="family-name"
              className={fieldClass}
              placeholder="Dupont"
            />
          </div>
        </div>

        <div>
          <label htmlFor="telephone" className="label-upper text-[9px] text-brun block mb-1.5">
            Téléphone <span aria-hidden="true">*</span>
            <span className="sr-only">(obligatoire)</span>
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            required
            autoComplete="tel"
            className={fieldClass}
            placeholder="06 XX XX XX XX"
          />
        </div>

        <div>
          <label htmlFor="email" className="label-upper text-[9px] text-brun block mb-1.5">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            placeholder="jean@exemple.fr"
          />
        </div>

        <div>
          <label htmlFor="ville" className="label-upper text-[9px] text-brun block mb-1.5">
            Ville <span aria-hidden="true">*</span>
            <span className="sr-only">(obligatoire)</span>
          </label>
          <input
            id="ville"
            name="ville"
            type="text"
            required
            autoComplete="address-level2"
            className={fieldClass}
            placeholder="Nice, Cannes, Antibes…"
          />
        </div>

        <div>
          <label htmlFor="projet" className="label-upper text-[9px] text-brun block mb-1.5">
            Type de projet
          </label>
          <ProjectSelect />
        </div>

        <div>
          <label htmlFor="message" className="label-upper text-[9px] text-brun block mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={`${fieldClass} resize-none`}
            placeholder="Décrivez votre projet, la surface souhaitée, les contraintes de terrain…"
          />
        </div>

        <PhotoPicker key={`photos-${formKey}`} onChange={setPhotos} />

        <div aria-live="assertive">
          {status === "error" && (
            <p role="alert" className="border border-red-300 bg-red-50 text-red-800 text-sm px-4 py-3">
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary w-full disabled:opacity-60 disabled:cursor-wait"
        >
          {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande de devis →"}
        </button>
        <p className="text-muted text-xs leading-relaxed">
          Univers Terrasses Bois utilise ces informations pour répondre à votre demande de devis. Elles sont conservées 3 ans
          après notre dernier échange et ne sont ni vendues ni utilisées pour de la publicité. Vous pouvez accéder à vos
          données, les corriger ou les faire supprimer en écrivant à contact@universterrassesbois.fr. En savoir plus dans
          notre{" "}
          <a href="/politique-de-confidentialite" className="underline hover:text-dore">
            politique de confidentialité
          </a>
          .
        </p>
      </form>
    </div>
  );
}
