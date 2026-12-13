import { notFound } from "next/navigation";

// Toute adresse inconnue sous une langue (/en/xyz, /xyz réécrit en /fr/xyz) → 404 dans la bonne langue.
export default function CatchAll() {
  notFound();
}
