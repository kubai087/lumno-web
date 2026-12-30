import { keepTogether } from "./line-breaks.ts";
import type { SupportedLocale } from "./locales";

const CJK_TEXT = /[\u3040-\u30ff\u3400-\u9fff]/;
/** A last line has at least this many characters. */
const MIN_LAST = 4;

/** The last words of a Chinese or Japanese text, from MIN_LAST characters up. */
function lastWords(text: string, locale: SupportedLocale): string {
  const run = /[\u3040-\u30ff\u3400-\u9fff]+$/.exec(text)?.[0] ?? "";
  let tail = "";
  for (const { segment } of [...new Intl.Segmenter(locale, { granularity: "word" }).segment(run)].reverse()) {
    if (tail.length >= MIN_LAST) break;
    tail = segment + tail;
  }
  return tail.length > MIN_LAST * 2 ? "" : tail;
}

/**
 * Drawn keys (GuideArticle.astro) with what follows them unspaced: punctuation, or a Korean particle.
 * Browsers may break a line after a box, which would open the next one with a full stop.
 */
const KEYS_WITH_TAIL =
  /((?:<span class="guide-keys"[^>]*>(?:<kbd\b[^>]*>(?:(?!<\/kbd>).)*<\/kbd>)+<\/span>)+)([.,;:!?)\]…。，、；：！？）」』]+|[\uac00-\ud7a3]+[.,]?)/g;

/**
 * Readies HTML made from our own Markdown for reading: words that belong
 * together share a line (keepTogether), keys keep the mark after them, and a Chinese or Japanese paragraph
 * doesn't end on a line of one or two characters.
 */
export function typesetHtml(html: string, locale: SupportedLocale): string {
  let verbatim = 0;
  const tied = html
    .split(/(<[^>]*>)/)
    .map((part, index) => {
      if (index % 2) {
        if (/^<(?:code|kbd|pre)\b/.test(part)) verbatim += 1;
        else if (/^<\/(?:code|kbd|pre)>/.test(part)) verbatim -= 1;
        return part;
      }
      return verbatim ? part : keepTogether(part, locale);
    })
    .join("")
    .replace(KEYS_WITH_TAIL, '<span class="keep-together">$1$2</span>');
  if (!/^(?:zh|ja)/.test(locale)) return tied;
  return tied.replace(
    /([^<>]+?)([。！？」』）]*(?:<\/a>|<\/strong>)?[。！？」』）]*)(?=\s*(?:<\/(?:p|li|td)>|$))/g,
    (whole, text: string, end: string) => {
      const tail = CJK_TEXT.test(text) ? lastWords(text, locale) : "";
      return tail ? `${text.slice(0, -tail.length)}<span class="keep-together">${tail}</span>${end}` : whole;
    },
  );
}
