// Layout racine du Studio Sanity : séparé du site (pas de menu, de pied de page ni de bannière cookies).
export const metadata = { title: "Studio — Univers Terrasses Bois", robots: { index: false, follow: false } };

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
