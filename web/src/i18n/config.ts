export const locales = ["en", "ur"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string | undefined): value is Locale => locales.includes(value as Locale);

/** A copy object with one entry per locale. */
export type Localized<T> = Record<Locale, T>;

/** Public URL for a site path in a locale. English has no prefix: "/about" vs "/ur/about". */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  if (path === "/") return "/ur";
  return `/ur${path}`;
}

/**
 * Splits a pathname into its locale and the site path ("/ur/about" -> ["ur", "/about"]). Also accepts the internal
 * "/en/..." form, which is what prerendered English pages see before the browser URL takes over.
 */
export function splitLocale(pathname: string): [Locale, string] {
  for (const l of locales) {
    if (pathname === `/${l}`) return [l, "/"];
    if (pathname.startsWith(`/${l}/`)) return [l, pathname.slice(l.length + 1)];
  }
  return [defaultLocale, pathname];
}

export const dir = (locale: Locale) => (locale === "ur" ? "rtl" : "ltr");

/** Forward arrow that points the reading direction. */
export const arrow = (locale: Locale) => (locale === "ur" ? "←" : "→");
