/*
 * What the site reports to trace.0http.com, apart from the browser parts
 * (scripts/analytics.ts): the shape of an event, and how links and labels are
 * written down. Nothing a visitor types, copies or searches for goes in.
 */
export type EventData = Record<string, string | number | boolean>;

export const SCROLL_STEPS = [25, 50, 75, 100];
export const STAY_STEPS = [30, 60, 180];

/** An event another script sends with `document.dispatchEvent(new CustomEvent(ANALYTICS_EVENT, { detail }))`. */
export const ANALYTICS_EVENT = "lumno:analytics";

const LABEL_LENGTH = 80;

/** A control's own words on one line, short enough to compare. */
export const eventLabel = (text: string | null | undefined) =>
  String(text ?? "").replace(/[\s\u00a0\u2060\u200b]+/g, " ").trim().slice(0, LABEL_LENGTH);

/** Which event a plain link is, and where it goes. The query is left out: it can hold what somebody typed. */
export function describeLink(href: string, pageUrl: string): { name: string; to: string } | null {
  let url: URL;
  let page: URL;
  try {
    page = new URL(pageUrl);
    url = new URL(href, page);
  } catch {
    return null;
  }
  if (url.protocol === "mailto:") return { name: "open_mail", to: "mail" };
  if (!/^https?:$/.test(url.protocol)) return null;
  if (url.origin !== page.origin) return { name: "open_outbound_link", to: `${url.hostname}${url.pathname}` };
  if (url.pathname === page.pathname && url.hash) return { name: "jump_to_section", to: url.hash };
  return { name: "open_page", to: `${url.pathname}${url.hash}` };
}

/** The steps of a scale that `value` has reached and that are not in `done` yet; they are added to it. */
export function newSteps(steps: readonly number[], value: number, done: Set<number>) {
  const reached = steps.filter((step) => value >= step && !done.has(step));
  reached.forEach((step) => done.add(step));
  return reached;
}
