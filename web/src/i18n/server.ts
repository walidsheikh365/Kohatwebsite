import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, localePath, type Locale, type Localized } from "./config";

/** The current locale, read from the root `[lang]` segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Page metadata with a localized title/description, canonical URL and language alternates. */
export async function pageMetadata(path: string, copy: Localized<{ title: string; description?: string }>): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: copy[locale].title,
    description: copy[locale].description,
    alternates: {
      canonical: localePath(locale, path),
      languages: { "en-PK": localePath("en", path), "ur-PK": localePath("ur", path) },
    },
  };
}
