/*
 * For demos that play inside something with a scroll entrance ([data-reveal],
 * scripts/home-reveal.ts): the entrance brings the picture in still, and the
 * demo starts once it has all but settled, so the two never move at once.
 */
export const ARRIVED_EVENT = "lumno:reveal-arrived";

const entranceOf = (element: Element) =>
  document.documentElement.hasAttribute("data-home-reveal")
    ? element.closest<HTMLElement>("[data-reveal]:not([data-arrived])")
    : null;

/** Runs `run` once the entrance around `element` has settled; right away when there is none. */
export function whenArrived(element: Element, run: () => void) {
  const entrance = entranceOf(element);
  if (entrance) entrance.addEventListener(ARRIVED_EVENT, () => run(), { once: true });
  else run();
}

/**
 * Runs `run` while the entrance around `element` is still below the screen: the
 * moment to put a demo on its first frame unseen, so it never comes in finished
 * and then jumps back.
 */
export function beforeArrival(element: Element, run: () => void) {
  const host = element.closest<HTMLElement>("[data-reveal]") ?? element;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (entry.boundingClientRect.top >= window.innerHeight) run();
    },
    { rootMargin: "0px 0px 40% 0px" },
  );
  observer.observe(host);
}

/** Sent to a card when it comes to the top of its deck (card-deck.ts). */
export const DECK_FRONT_EVENT = "lumno:deck-front";
