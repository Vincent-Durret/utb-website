import { Resend } from "resend";
import { CONTACT_LIMITS, formatSize } from "@/lib/contact";
import { SITE_EMAIL } from "@/lib/site";
import { getDictionary, fmt } from "@/dictionaries";
import { asLocale, type Locale } from "@/lib/i18n";

// Le mail envoyé à l'entreprise reste en français ; seuls les messages renvoyés au visiteur suivent sa langue.
const fr = getDictionary("fr");
const LANG_NAMES: Record<Locale, string> = { fr: "Français", en: "Anglais", it: "Italien" };

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const text = (form: FormData, key: string, max: number) => {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
};

// Vérifie le contenu réel du fichier (le type annoncé par le navigateur peut être faux).
async function matchesSignature(file: File): Promise<boolean> {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  switch (file.type) {
    case "image/jpeg": return b[0] === 0xff && b[1] === 0xd8;
    case "image/png": return b[0] === 0x89 && ascii(1, 4) === "PNG";
    case "image/webp": return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
    case "application/pdf": return ascii(0, 5) === "%PDF-";
    default: return false;
  }
}

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(fr.form.errors.unreadable, 400);
  }

  const lang = asLocale(text(form, "lang", 5));
  const t = getDictionary(lang);
  const e = t.form.errors;
  const size = (bytes: number) => formatSize(bytes, t.form.units);
  const totalMax = size(CONTACT_LIMITS.maxTotalBytes);
  const phone = { phone: t.phone };

  // Champ piège (invisible pour un humain) : un robot le remplit, on répond "ok" sans rien envoyer.
  if (text(form, "website", 200)) return Response.json({ ok: true });

  const prenom = text(form, "prenom", 100);
  const nom = text(form, "nom", 100);
  const telephone = text(form, "telephone", 40);
  const email = text(form, "email", 200);
  const ville = text(form, "ville", 100);
  const projet = text(form, "projet", 50);
  const message = text(form, "message", 5000);

  if (!prenom || !nom || !telephone || !ville) {
    return fail(e.required, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail(e.email, 400);
  }
  const projetLabel = (fr.form.projectOptions as Record<string, string>)[projet] ?? "Non précisé";

  const files = form.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > CONTACT_LIMITS.maxFiles) {
    return fail(fmt(e.tooMany, { max: CONTACT_LIMITS.maxFiles }), 400);
  }
  if (files.some((f) => !(CONTACT_LIMITS.allowedTypes as readonly string[]).includes(f.type))) {
    return fail(e.type, 400);
  }
  if (!(await Promise.all(files.map(matchesSignature))).every(Boolean)) {
    return fail(e.signature, 400);
  }
  const total = files.reduce((sum, f) => sum + f.size, 0);
  if (total > CONTACT_LIMITS.maxTotalBytes) {
    return fail(fmt(e.tooBig, { size: size(total), total: totalMax }), 413);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!apiKey || !from) {
    console.error("[contact] RESEND_API_KEY ou RESEND_FROM manquant : demande non envoyée.");
    return fail(fmt(e.unavailable, phone), 503);
  }

  const lignes: [string, string][] = [
    ["Prénom", prenom],
    ["Nom", nom],
    ["Téléphone", telephone],
    ["Email", email || "Non renseigné"],
    ["Ville", ville],
    ["Type de projet", projetLabel],
    ["Langue du client", LANG_NAMES[lang]],
    ["Fichiers joints", files.length ? String(files.length) : "Aucun"],
  ];

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: process.env.RESEND_TO || SITE_EMAIL,
    replyTo: email || undefined,
    subject: `Demande de devis — ${prenom} ${nom}, ${ville}`,
    text: [...lignes.map(([k, v]) => `${k} : ${v}`), "", "Message :", message || "(aucun message)"].join("\n"),
    html: `<div style="font-family:Arial,sans-serif;color:#2c2c2c">
      <h2 style="margin:0 0 12px">Nouvelle demande de devis</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${lignes.map(([k, v]) => `<tr><td style="color:#7a6a4f"><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`).join("")}
      </table>
      <h3 style="margin:18px 0 6px">Message</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(message) || "(aucun message)"}</p>
    </div>`,
    attachments: await Promise.all(
      files.map(async (f, i) => ({
        filename: f.name || `fichier-${i + 1}${f.type === "application/pdf" ? ".pdf" : ".jpg"}`,
        content: Buffer.from(await f.arrayBuffer()),
      }))
    ),
  });

  if (error) {
    console.error("[contact] Resend :", error);
    return fail(fmt(e.failed, phone), 502);
  }
  return Response.json({ ok: true });
}
