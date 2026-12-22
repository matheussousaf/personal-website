export const locales = ["en", "pt"] as const;
export type Locale = (typeof locales)[number];

/** Value for `<html lang>`, `hreflang` and `Intl`. */
export const htmlLang = { en: "en", pt: "pt-BR" } as const satisfies Record<Locale, string>;

/** Each language names itself, whichever page links to it. */
export const languageNames = { en: "english", pt: "português" } as const satisfies Record<Locale, string>;

/** English keeps the unprefixed URLs; Portuguese lives under /pt with the same paths and slugs. */
export function localizePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/pt" : `/pt${path}`;
}

/** Route that serves a notebook view directly; contact and other views only exist as fragments of the index. */
export function viewPath(view: string): string {
  if (view === "about" || view === "writing") return `/${view}`;
  if (view.startsWith("post-")) return `/posts/${view.slice("post-".length)}`;
  return "/";
}
