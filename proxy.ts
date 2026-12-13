import { NextResponse, type NextRequest } from "next/server";

// Routage par langue : le français est servi sans préfixe (réécriture interne vers /fr/…),
// /en/… et /it/… sont servis tels quels, /fr/… redirige vers l'adresse sans préfixe.
// Pas de détection de la langue du navigateur (voir la spec i18n).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/en" || pathname.startsWith("/en/") || pathname === "/it" || pathname.startsWith("/it/")) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/fr${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Ni l'API, ni le Studio, ni les fichiers internes ou statiques (tout chemin avec un point).
  matcher: ["/((?!api|studio|_next|.*\\..*).*)"],
};
