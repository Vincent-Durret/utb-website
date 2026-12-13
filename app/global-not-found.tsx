import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// 404 pour les adresses qui ne passent par aucun layout (fichiers inexistants, etc.).
// Les adresses de pages inconnues sont traitées par app/[lang]/not-found.tsx, dans la bonne langue.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Page introuvable | Univers Terrasses Bois",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex items-center justify-center bg-creme text-noir-bois px-6">
        <div className="text-center">
          <div className="label-upper text-dore text-[9px] mb-3">Erreur 404</div>
          <h1 className="mb-6">Page introuvable</h1>
          <a href="/" className="btn btn-primary">Retour à l&apos;accueil</a>
        </div>
      </body>
    </html>
  );
}
