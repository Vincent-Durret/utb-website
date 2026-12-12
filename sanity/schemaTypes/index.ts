import realisation from "./realisation";
import actualite from "./actualite";
import avis from "./avis";
import service from "./service";
import guide from "./guide";
import ville from "./ville";

export const schemaTypes = [realisation, actualite, avis, service, guide, ville];

// Types de pages à contenu fixe : on les modifie, on n'en crée ni n'en supprime.
export const FIXED_DOCUMENT_TYPES = ["service", "guide", "ville"];

// Export `schema` for root sanity.config.ts compatibility
export const schema = { types: schemaTypes };
