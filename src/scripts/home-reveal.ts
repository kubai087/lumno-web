import { ARRIVED_EVENT } from "./reveal-arrival";

/*
 * Scroll entrance for the homepage below the hero (styles in styles/home.css).
 * Every [data-reveal] element waits for the hero intro to finish, then plays
 * once, the first time it scrolls into view. Its value says what it is, and so
 * how it comes in:
 *
 *   text    a line of copy: a short rise
 *   panel   a full-width picture: opens out to its frame, as the hero's does
 *   row     a track of cards: the cards inside follow each other
 *   (none)  a card
 *
 * Elements that come into view in the same frame follow each other in document
 * order: lines close together, a breath before the picture they introduce, then
 * card after card. Demos inside wait for ARRIVED_EVENT (reveal-arrival.ts).
 */
const GAP_MS = { line: 70, picture: 140, card: 100 };
const MAX_DELAY_MS = 420;
/** How far into its entrance an element looks settled; the rest is the curve's tail. */
const ARRIVED_AT = 0.6;
// Kept with the durations in home.css.
const DURATION_MS: Record<string, number> = { text: 640, panel: 1100, row: 1000, "": 800 };

const root = document.documentElement;
const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
const pending = new Set(targets);

const kindOf = (element: HTMLElement) => element.dataset.reveal || "";

/** The elements that move: a row's cards, or the element itself. */
const moversOf = (element: HTMLElement) =>
  kindOf(element) === "row" ? (Array.from(element.children) as HTMLElement[]) : [element];

const arrive = (element: HTMLElement) => {
  if ("arrived" in element.dataset) return;
  element.dataset.arrived = "";
  element.dispatchEvent(new Event(ARRIVED_EVENT));
};

const settle = (element: HTMLElement) => {
  element.dataset.revealed = "done";
  moversOf(element).forEach((mover) => mover.style.removeProperty("--reveal-delay"));
  arrive(element);
};

const play = (element: HTMLElement, delay: number) => {
  pending.delete(element);
  const duration = DURATION_MS[kindOf(element)] ?? DURATION_MS[""];
  const movers = moversOf(element);
  movers.forEach((mover) => mover.style.setProperty("--reveal-delay", `${delay}ms`));
  element.dataset.revealed = "in";
  window.setTimeout(() => arrive(element), delay + duration * ARRIVED_AT);
  // Its own entrance only: anything else that moves it may never finish.
  const animations = movers.flatMap((mover) => mover.getAnimations())
    .filter((animation) => animation instanceof CSSAnimation && animation.animationName.startsWith("home-reveal"));
  Promise.allSettled(animations.map((animation) => animation.finished)).then(() => settle(element));
};

/** The pause between one element and the one before it. */
const gapAfter = (previous: HTMLElement, element: HTMLElement) => {
  if (kindOf(element) === "text") return GAP_MS.line;
  return kindOf(previous) === "text" ? GAP_MS.picture : GAP_MS.card;
};

const start = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      const arrived = entries
        .filter((entry) => entry.isIntersecting && pending.has(entry.target as HTMLElement))
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => targets.indexOf(a) - targets.indexOf(b));
      let delay = 0;
      arrived.forEach((element, index) => {
        observer.unobserve(element);
        if (index) delay = Math.min(MAX_DELAY_MS, delay + gapAfter(arrived[index - 1], element));
        play(element, delay);
        // The cards of a sliding row that wait beyond the window's edge come in with it, not one by one as they slide in.
        pending.forEach((other) => {
          if (other.parentElement !== element.parentElement || other.getBoundingClientRect().left < window.innerWidth) return;
          observer.unobserve(other);
          pending.delete(other);
          settle(other);
        });
      });

      // A jump (anchor link, restored scroll) skips whatever lies above the viewport;
      // show those as they are instead of saving an entrance for the way back up.
      if (window.scrollY <= 0) return;
      pending.forEach((element) => {
        if (element.getBoundingClientRect().bottom > 0) return;
        observer.unobserve(element);
        pending.delete(element);
        settle(element);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  pending.forEach((element) => observer.observe(element));
};

const introFinished = () =>
  document.body.dataset.homeIntro === "complete" || !root.hasAttribute("data-home-intro-js");

// Crawlers never scroll, so anything waiting for its entrance would stay transparent for them
// (html[data-crawler] is set by the homepage head script).
if (
  targets.length
  && !root.hasAttribute("data-crawler")
  && typeof IntersectionObserver === "function"
  && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  root.setAttribute("data-home-reveal", "");

  if (introFinished()) {
    start();
  } else {
    // The sections below the hero stay hidden through the intro; start once it hands over
    // (or once the head script lifts a stalled intro).
    const introWatcher = new MutationObserver(() => {
      if (!introFinished()) return;
      introWatcher.disconnect();
      start();
    });
    introWatcher.observe(document.body, { attributes: true, attributeFilter: ["data-home-intro"] });
    introWatcher.observe(root, { attributes: true, attributeFilter: ["data-home-intro-js"] });
  }
}
