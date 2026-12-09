export const locales = ["en", "zh-CN", "fil", "ne", "hi", "es", "th", "si", "it", "de", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  "zh-CN": "简体中文",
  fil: "Filipino",
  ne: "नेपाली",
  hi: "हिन्दी",
  es: "Español",
  th: "ไทย",
  si: "සිංහල",
  it: "Italiano",
  de: "Deutsch",
  fr: "Français",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localizedPath(locale: Locale, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) {
    throw new Error("A local absolute path is required");
  }
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Change only the locale prefix, preserving the path, query and fragment. */
export function switchLocalePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) {
    throw new Error("A local absolute path is required");
  }
  const url = new URL(path, "https://dembassy.ky");
  const segments = url.pathname.split("/");
  if (isLocale(segments[1])) segments.splice(1, 1);
  const pathname = segments.join("/") || "/";
  return localizedPath(locale, pathname) + url.search + url.hash;
}
