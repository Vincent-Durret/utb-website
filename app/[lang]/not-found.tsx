import type { Metadata } from "next";
import NotFoundContent from "@/components/i18n/NotFoundContent";

// Le titre de l'onglet reste neutre : not-found.tsx ne connaît pas la langue de la page.
export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundContent />;
}
