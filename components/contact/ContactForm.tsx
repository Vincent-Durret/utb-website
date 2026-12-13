"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import ProjectSelect from "@/components/contact/ProjectSelect";
import PhotoPicker from "@/components/contact/PhotoPicker";
import { useI18n } from "@/components/i18n/I18nProvider";
import { fmt } from "@/dictionaries/types";

const fieldClass =
  "w-full border border-beige-card bg-white px-4 py-3 text-noir-bois focus:outline-none focus:border-dore transition-colors";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [formKey, setFormKey] = useState(0);
  const { lang, t, href } = useI18n();
  const f = t.form;
  const phone = { phone: t.phone };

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
      setError(json?.error ?? fmt(f.errorGeneric, phone));
    } catch {
      setError(fmt(f.errorNetwork, phone));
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
        <div className="label-upper text-dore text-[9px] mb-3">{f.success.kicker}</div>
        <h2 id="form-title" className="text-noir-bois mb-3">{f.success.title}</h2>
        <p className="text-muted mb-6">
          {fmt(f.success.text, phone)}
        </p>
        <button type="button" onClick={sendAnother} className="btn btn-outline">
          {f.success.again}
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="label-upper text-brun text-[9px] mb-3">{f.kicker}</div>
      <h2 id="form-title" className="text-noir-bois mb-2">{f.title}</h2>
      <p className="text-muted mb-8">{f.subtitle}</p>

      <form key={formKey} className="space-y-5" onSubmit={handleSubmit} aria-label={f.ariaLabel}>
        <input type="hidden" name="lang" value={lang} />
        {/* Champ piège anti-spam : invisible pour les humains */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">{f.honeypot}</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <p className="text-muted text-xs">
          {f.requiredBefore} <span aria-label={f.asteriskAria}>*</span> {f.requiredAfter}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="prenom" className="label-upper text-[9px] text-brun block mb-1.5">
              {f.firstName} <span aria-hidden="true">*</span>
              <span className="sr-only">{f.requiredSr}</span>
            </label>
            <input
              id="prenom"
              name="prenom"
              type="text"
              required
              autoComplete="given-name"
              className={fieldClass}
              placeholder={f.firstNamePlaceholder}
            />
          </div>
          <div>
            <label htmlFor="nom" className="label-upper text-[9px] text-brun block mb-1.5">
              {f.lastName} <span aria-hidden="true">*</span>
              <span className="sr-only">{f.requiredSr}</span>
            </label>
            <input
              id="nom"
              name="nom"
              type="text"
              required
              autoComplete="family-name"
              className={fieldClass}
              placeholder={f.lastNamePlaceholder}
            />
          </div>
        </div>

        <div>
          <label htmlFor="telephone" className="label-upper text-[9px] text-brun block mb-1.5">
            {f.phone} <span aria-hidden="true">*</span>
              <span className="sr-only">{f.requiredSr}</span>
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            required
            autoComplete="tel"
            className={fieldClass}
            placeholder={f.phonePlaceholder}
          />
        </div>

        <div>
          <label htmlFor="email" className="label-upper text-[9px] text-brun block mb-1.5">
            {f.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            placeholder={f.emailPlaceholder}
          />
        </div>

        <div>
          <label htmlFor="ville" className="label-upper text-[9px] text-brun block mb-1.5">
            {f.city} <span aria-hidden="true">*</span>
              <span className="sr-only">{f.requiredSr}</span>
          </label>
          <input
            id="ville"
            name="ville"
            type="text"
            required
            autoComplete="address-level2"
            className={fieldClass}
            placeholder={f.cityPlaceholder}
          />
        </div>

        <div>
          <label htmlFor="projet" className="label-upper text-[9px] text-brun block mb-1.5">
            {f.project}
          </label>
          <ProjectSelect />
        </div>

        <div>
          <label htmlFor="message" className="label-upper text-[9px] text-brun block mb-1.5">
            {f.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={`${fieldClass} resize-none`}
            placeholder={f.messagePlaceholder}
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
          {status === "sending" ? f.sending : f.submit}
        </button>
        <p className="text-muted text-xs leading-relaxed">
          {f.privacyBefore}{" "}
          <Link href={href("/politique-de-confidentialite")} className="underline hover:text-dore">
            {f.privacyLink}
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
