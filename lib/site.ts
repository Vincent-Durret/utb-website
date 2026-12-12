export const SITE_URL = "https://www.universterrassesbois.fr";
export const SITE_NAME = "Univers Terrasses Bois";
export const SITE_PHONE = "+33755625251";
export const SITE_EMAIL = "contact@universterrassesbois.fr";

export const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
