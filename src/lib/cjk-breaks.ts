/** Product words the segmenter would split. */
const KEEP_WHOLE = ["命令栏", "命令列", "标签页", "分頁", "搜索框", "搜尋框", "快捷键", "快速鍵", "地址栏", "網址列", "画中画", "子母畫面"];
/** A break never leaves fewer characters than this on either side of it. */
const MIN_RUN = 4;

/**
 * Splits Chinese copy where a line may break inside a clause: between words,
 * and only in clauses longer than `longest` characters. The site keeps clauses
 * whole (word-break: keep-all), so without these a clause too wide for a phone
 * breaks at any character. Join the pieces with <wbr>.
 */
export function splitLongClauses(text: string, longest: number): string[] {
  const words = new Intl.Segmenter("zh", { granularity: "word" });
  return text.split(/(?<=[，、；：。？！])/).flatMap((clause) => {
    if (!/[\u4e00-\u9fff]/.test(clause) || [...clause].length <= longest) return [clause];
    const whole = KEEP_WHOLE.flatMap((word) =>
      [...clause.matchAll(new RegExp(word, "g"))].map(({ index }) => [index, index + word.length]),
    );
    const breaks = [...words.segment(clause)]
      .filter(({ index, segment, isWordLike }) =>
        isWordLike &&
        /^[\u4e00-\u9fff]{2,}/.test(segment) &&
        index >= MIN_RUN &&
        clause.length - index > MIN_RUN &&
        !whole.some(([start, end]) => index > start && index < end))
      .map(({ index }) => index);
    return [0, ...breaks].map((start, i) => clause.slice(start, breaks[i]));
  });
}
