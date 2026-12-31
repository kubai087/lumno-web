import { keepTogether, splitQuestions } from "./line-breaks.ts";
import type { SupportedLocale } from "./locales";

/** The last two characters of a Chinese or Japanese paragraph, and the marks that close it. */
const LAST_PAIR =
  /([\u3040-\u30ff\u3400-\u9fff]{2})([。！？」』）]*(?:<\/a>|<\/strong>)?[。！？」』）]*)(?=\s*(?:<\/(?:p|li|td)>|$))/g;

/**
 * Drawn keys (GuideArticle.astro) with what follows them unspaced: punctuation, or a Korean particle.
 * Browsers may break a line after a box, which would open the next one with a full stop.
 */
const KEYS_WITH_TAIL =
  /((?:<span class="guide-keys"[^>]*>(?:<kbd\b[^>]*>(?:(?!<\/kbd>).)*<\/kbd>)+<\/span>)+)([.,;:!?)\]…。，、；：！？）」』]+|[\uac00-\ud7a3]+[.,]?)/g;

/** A heading that asks two questions starts the second on a line of its own when they don't share one. */
function splitHeadingQuestions(html: string): string {
  return html.replace(/(<h([2-4])\b[^>]*>)([^<]*[?？]\s[^<]+)(?=<\/h\2>)/g, (_, open, _level, text) =>
    open + splitQuestions(text).map((part) => `<span class="reading-question">${part}</span>`).join(" "));
}

/**
 * Readies HTML made from our own Markdown for reading: words that belong
 * together share a line (keepTogether), keys keep the mark after them, and a Chinese or Japanese paragraph
 * doesn't end on a line of one character. Everything else fills its lines.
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
  if (!/^(?:zh|ja)/.test(locale)) return splitHeadingQuestions(tied);
  return tied.replace(LAST_PAIR, '<span class="keep-together">$1</span>$2');
}
