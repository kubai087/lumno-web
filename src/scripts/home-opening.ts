/*
 * Brings in the homepage sections that sat out the opening (html[data-home-opening],
 * set in the page's head). Laying the whole page out at once would hold up the
 * hero's entrance, so they follow once it is over, one in each idle moment.
 */
const root = document.documentElement;
/** In case the entrance never reports its end (a background tab, for one). */
const LATEST_MS = 6000;

if (root.hasAttribute("data-home-opening")) {
  const waiting = Array.from(document.querySelectorAll<HTMLElement>("main > section:not(.hero-section)"));
  const whenIdle = (run: () => void) =>
    typeof requestIdleCallback === "function" ? requestIdleCallback(run, { timeout: 500 }) : setTimeout(run, 60);

  const layOutNext = () => {
    const section = waiting.shift();
    if (!section) return root.removeAttribute("data-home-opening");
    section.dataset.laidOut = "";
    // A frame in between, so each section is a piece of work of its own.
    requestAnimationFrame(() => whenIdle(layOutNext));
  };

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    whenIdle(layOutNext);
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) start();
  else if (root.hasAttribute("data-home-intro-js")) {
    document.addEventListener("lumno:home-intro-complete", start, { once: true });
  } else {
    document.addEventListener("animationend", (event) => {
      if (event.animationName === "home-hero-open") start();
    });
  }
  setTimeout(start, LATEST_MS);

  // A link further down the page needs every section at its real height before it scrolls there.
  document.addEventListener(
    "click",
    (event) => {
      if (event.target instanceof Element && event.target.closest('a[href*="#"]')) root.removeAttribute("data-home-opening");
    },
    true,
  );
}
