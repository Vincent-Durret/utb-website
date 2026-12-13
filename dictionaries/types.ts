// Le dictionnaire français fait référence : les autres langues doivent avoir exactement les mêmes clés.
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof import("./fr").fr>;

/** Remplace {nom} par sa valeur : fmt("{n} photos", { n: 3 }) → "3 photos". */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
