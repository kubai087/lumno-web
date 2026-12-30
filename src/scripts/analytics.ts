/*
 * Reports how a page is used to trace.0http.com. Analytics.astro loads it on
 * every page, and it needs nothing from a page to work: links, buttons, tabs
 * and folded text are described from their markup.
 *
 * A page can say more:
 *   data-analytics-event / -label / -category   name a control's own event
 *   data-analytics-place                        name a part of the page; a section's id does the same
 */
import {
  ANALYTICS_EVENT,
  SCROLL_STEPS,
  STAY_STEPS,
  describeLink,
  eventLabel,
  newSteps,
  type EventData,
} from "../lib/analytics-events";
import { isDarkTheme } from "../lib/theme";

type Tracker = { track: (name: string, data?: EventData) => void };

const QUEUE_LIMIT = 30;
const VIEW_DELAY_MS = 1000;
const SCROLL_SETTLE_MS = 250;
const STAY_TICK_S = 5;

const root = document.documentElement;
const tracker = () => (window as Window & { umami?: Tracker }).umami;
const queue: Array<[string, EventData]> = [];

function send(name: string, data: EventData = {}) {
  const event: [string, EventData] = [name, { ...data, lang: root.lang, theme: isDarkTheme() ? "dark" : "light" }];
  const ready = tracker();
  if (ready) ready.track(...event);
  else if (queue.length < QUEUE_LIMIT) queue.push(event);
}

// The tracker loads on its own; what happens before it is ready waits.
document.querySelector("script[data-analytics-tracker]")?.addEventListener("load", () => {
  queue.splice(0).forEach((event) => tracker()?.track(...event));
});

/** The part of the page something is in. */
function placeOf(element: Element) {
  const named = element.closest<HTMLElement>("[data-analytics-place], dialog, [role='dialog'], section[id]");
  if (named) return named.dataset.analyticsPlace || named.id || "dialog";
  return element.closest("header, footer, aside, nav, main")?.tagName.toLowerCase() ?? "page";
}

function describeClick(target: Element): [string, EventData] | null {
  const control = target.closest<HTMLElement>("[data-analytics-event], [data-theme-choice], [data-lang-value], a[href], button, summary, [role='tab']");
  if (!control) return null;
  const { dataset } = control;
  const link = control instanceof HTMLAnchorElement ? describeLink(control.href, location.href) : null;

  if (dataset.analyticsEvent) {
    return [dataset.analyticsEvent, {
      ...(dataset.analyticsLabel && { label: dataset.analyticsLabel }),
      ...(dataset.analyticsCategory && { category: dataset.analyticsCategory }),
      ...(link && { to: link.to }),
    }];
  }
  if (dataset.themeChoice) return ["choose_theme", { choice: dataset.themeChoice }];
  if (dataset.langValue) return ["choose_language", { choice: dataset.langValue }];
  if (dataset.langHintGo !== undefined) return ["answer_language_hint", { answer: "switch" }];
  if (dataset.langHintStay !== undefined) return ["answer_language_hint", { answer: "stay" }];
  if (dataset.langHintClose !== undefined) return ["answer_language_hint", { answer: "close" }];
  if (dataset.guideCopy !== undefined) return ["copy_code", {}];
  if (dataset.guideZoom !== undefined) return ["open_screenshot", { label: eventLabel(control.querySelector("img")?.alt) }];
  if (dataset.guideSheetOpen) return ["open_help_list", { list: dataset.guideSheetOpen }];
  if (dataset.result) return ["open_help_result", { rank: Number(dataset.result) + 1, to: link?.to ?? "" }];

  const label = eventLabel(control.getAttribute("aria-label") || control.textContent);
  if (control.getAttribute("role") === "tab") return ["select_tab", { label }];
  if (control instanceof HTMLElement && control.tagName === "SUMMARY") {
    // Runs before the browser folds or unfolds it.
    return ["toggle_details", { label, open: !control.parentElement?.hasAttribute("open") }];
  }
  if (control.tagName === "A") return link && [link.name, { to: link.to, label }];
  return ["press_button", { label }];
}

// Capturing: a control may stop the click, or change before it gets here.
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const described = describeClick(event.target);
  if (described) send(described[0], { ...described[1], place: placeOf(event.target) });
}, true);

document.addEventListener(ANALYTICS_EVENT, (event) => {
  const { name, ...data } = (event as CustomEvent<EventData & { name: string }>).detail;
  send(name, data);
});

// That something was copied and where, never what.
document.addEventListener("copy", (event) => {
  if (event.target instanceof Element) send("copy_text", { place: placeOf(event.target) });
});

// A section counts as seen once it has crossed the middle of the screen for a moment.
const timers = new Map<Element, number>();
const sections = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    window.clearTimeout(timers.get(target));
    if (!isIntersecting) return;
    timers.set(target, window.setTimeout(() => {
      sections.unobserve(target);
      send("view_section", { section: placeOf(target) });
    }, VIEW_DELAY_MS));
  });
}, { rootMargin: "-45% 0px -45% 0px" });
document.querySelectorAll("main section[id], main section[data-analytics-place], footer[data-analytics-place]").forEach((section) => sections.observe(section));

const scrolled = new Set<number>();
let scrollTimer = 0;
const reportScroll = () => {
  const room = root.scrollHeight - innerHeight;
  if (room <= 0) return;
  // Rounded, so a page that ends on a fraction of a pixel still reaches 100.
  newSteps(SCROLL_STEPS, Math.round((scrollY / room) * 100), scrolled).forEach((percent) => send("scroll_depth", { percent }));
  if (scrolled.size === SCROLL_STEPS.length) removeEventListener("scroll", onScroll);
};
function onScroll() {
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(reportScroll, SCROLL_SETTLE_MS);
}
addEventListener("scroll", onScroll, { passive: true });

// Time with the page in front of the visitor.
const stayed = new Set<number>();
let seconds = 0;
const clock = window.setInterval(() => {
  if (document.hidden) return;
  seconds += STAY_TICK_S;
  newSteps(STAY_STEPS, seconds, stayed).forEach((step) => send("stay", { seconds: step }));
  if (stayed.size === STAY_STEPS.length) window.clearInterval(clock);
}, STAY_TICK_S * 1000);
