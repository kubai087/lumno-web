import { marked } from "marked";

const renderInline = (markdown: string) => marked.parseInline(markdown || "", { async: false });

/** A release note reads "what: how it works". The part before the colon is set apart, so a list can be scanned. */
export function renderReleaseNote(markdown: string): string {
  const lead = /^([^:：。，,.`<>[\]*_]{1,60})([:：])(?!\/\/)/.exec(markdown || "");
  if (!lead) return renderInline(markdown);
  return `<strong>${renderInline(lead[1])}${lead[2]}</strong>${renderInline(markdown.slice(lead[0].length))}`;
}
