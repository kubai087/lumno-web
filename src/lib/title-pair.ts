/**
 * A "\n" in a title splits it into a roman lead line and an italic accent line,
 * the editorial pair the hero slogan uses. Copy without one renders as is.
 */
export function splitTitlePair(title: string): { lead: string; accent: string } | null {
  const index = title.indexOf("\n");
  if (index < 0) return null;
  return { lead: title.slice(0, index), accent: title.slice(index + 1) };
}

const CJK = /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/;

/**
 * The clauses of a Chinese, Japanese or Korean title, split at its first comma:
 * a title too long for one line breaks there. Other titles are one clause.
 */
export function splitTitleClauses(title: string): { text: string; comma: string; space: string }[] {
  // "、" also joins a list in Chinese, so a "，" is the clause break when there is one.
  const pattern = title.includes("，") ? /^([^，]+)(，)(\s*)(.+)$/ : /^([^、,]+)([、,])(\s*)(.+)$/;
  const match = CJK.test(title) ? title.match(pattern) : null;
  if (!match) return [{ text: title, comma: "", space: "" }];
  const [, first, comma, space, rest] = match;
  return [
    { text: first, comma, space },
    { text: rest, comma: "", space: "" },
  ];
}
