import type { SupportedLocale } from "./locales";

const NBSP = "\u00a0";
const JOINER = "\u2060";

/** Words too short to end a line: they belong to the word after them. */
const LEANING: Partial<Record<SupportedLocale, string>> = {
  en: "a|an|I",
  fr: "à|y|a|ou|et|un|en|de",
  es: "a|e|o|u|y|ni|un|en|de|la|el",
  "pt-BR": "a|à|e|é|o|ou|um|em|de",
  ru: "а|в|во|и|к|ко|о|об|с|со|у|я|на|не|ни|но|по|до|за|из|от|для|без|или|при|под|над",
};

/**
 * Ties words that read as one with no-break spaces, by each language's habits:
 * a short word to the next, a number to what it counts, a dash to what it
 * follows, the keys of a shortcut to each other. The copy itself stays plain in
 * its file, and a line still breaks at every other space.
 */
export function keepTogether(text: string, locale: SupportedLocale): string {
  if (!text.includes(" ") && !text.includes("-")) return text;
  let out = text
    .replaceAll(" + ", `${NBSP}+${NBSP}`)
    .replace(/ (?=[—–] )/g, NBSP)
    .replace(/(\d) (?=\p{L})/gu, `$1${NBSP}`)
    // A licence or a version number is no place for a line break.
    .replace(/(\p{Lu})-(?=\d)/gu, `$1-${JOINER}`);
  if (locale === "fr") out = out.replace(/ (?=[?!:;»])/g, NBSP).replace(/« /g, `«${NBSP}`);
  const leaning = LEANING[locale];
  if (leaning) out = out.replace(new RegExp(`(?<![\\p{L}\\d’'-])(${leaning}) (?=[\\p{L}\\d«“])`, "giu"), `$1${NBSP}`);
  return out;
}

/** The same for every string of a block of copy. */
export function keepCopyTogether<T>(copy: T, locale: SupportedLocale): T {
  if (typeof copy === "string") return keepTogether(copy, locale) as T;
  if (Array.isArray(copy)) return copy.map((item) => keepCopyTogether(item, locale)) as T;
  if (!copy || typeof copy !== "object") return copy;
  return Object.fromEntries(Object.entries(copy).map(([key, value]) => [key, keepCopyTogether(value, locale)])) as T;
}

/** The questions of a short text, each to start on a line of its own when they don't share one. */
export function splitQuestions(text: string): string[] {
  return text.split(/(?<=[?？])\s*(?=\S)/);
}

/** Text for search engines and shared links, with ordinary spaces where the page keeps words together. */
export function withPlainSpaces(text: string): string {
  return text.replaceAll("\u00a0", " ").replaceAll("\u2060", "");
}
