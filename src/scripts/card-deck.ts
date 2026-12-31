/*
 * Cards dealt by the scroll, on phones. `[data-card-deck]` holds a pinned block
 * (`[data-deck-pin]`) with a list of cards lying on one another: while the
 * block is pinned, scrolling moves the top card off to one side along a curve
 * and the ones under it rise a place. The scroll position alone says where
 * every card is, so a card follows the finger and scrolling back returns it.
 * Let go, and the browser's own scroll snapping finishes the card: one swipe
 * deals one card and none rests halfway (the stops are in CommandBarSection).
 * While a page can snap, an iPhone brakes every scroll on it, wherever it is: a
 * swipe glides a quarter as far. So on touch screens the snapping is on only
 * while the scroll is heading through the deck, never for the rest of the page.
 * Low windows and reduced motion keep the list's own layout.
 *
 * Where the browser has scroll timelines it moves the cards itself, along
 * keyframes worked out here once: Safari holds scripts to 60 frames a second
 * while the page scrolls at 120. Only `transform` is animated so, since on
 * iPhones nothing else gets the faster rate. Other browsers have the same
 * places written for them on every frame.
 *
 * `data-deck` on a card says whether it is on top ("front") or not ("under",
 * "away"); DECK_FRONT_EVENT tells its demo that its turn has come.
 */
import { DECK_FRONT_EVENT } from "./reveal-arrival";

/** The part of each step a card lies still for before it leaves: only enough to sit out a stop a pixel off. */
const HOLD = 0.01;
/** The part of each step by which it is gone. Over the rest the next card lies still, so a long swipe doesn't start on it. */
const GONE = 0.7;
/** The part of its way over which a card picks up speed; from there it keeps the scroll's pace. */
const START = 0.35;
const TURN_DEG = 9;
/** How much of the next two cards shows below the top one. */
const PEEK_PX = 10;
const SHRINK = 0.045;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

const travel = (gone: number) =>
  (gone < START ? (gone * gone) / (2 * START) : gone - START / 2) / (1 - START / 2);

/** How far each card has gone, from 0 (lying) to 1 (away). The last one stays. */
const awayAt = (progress: number, count: number) =>
  Array.from({ length: count }, (_, index) =>
    index === count - 1 ? 0 : clamp((progress - index - HOLD) / (GONE - HOLD), 0, 1));

const sum = (parts: number[]) => parts.reduce((total, part) => total + part, 0);

/** Where a card is, as a transform. */
const placeOf = (index: number, away: number[], width: number) => {
  const gone = away[index];
  const side = index % 2 ? -1 : 1;
  const sunk = clamp(index - sum(away), 0, 3);
  const x = side * travel(gone) * width * 1.1;
  const y = gone * (90 * gone - 30) + sunk * PEEK_PX;
  return `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${(side * travel(gone) * TURN_DEG).toFixed(3)}deg) scale(${(1 - sunk * SHRINK).toFixed(4)})`;
};

/** The points between which a card moves in a straight line: the still parts need two, the curve this many. */
const CURVE_POINTS = 12;
const keyframesOf = (index: number, count: number, width: number): Keyframe[] => {
  const last = count - 1;
  const points = [0];
  for (let turn = 0; turn < last; turn += 1) {
    for (let point = 0; point <= CURVE_POINTS; point += 1) {
      points.push(turn + HOLD + ((GONE - HOLD) * point) / CURVE_POINTS);
    }
  }
  points.push(last);
  return points.map((progress) => ({ offset: progress / last, transform: placeOf(index, awayAt(progress, count), width) }));
};

/** TypeScript has no constructor for it yet. */
type ViewTimelineConstructor = new (options: { subject: Element; axis: "block"; inset: string }) => AnimationTimeline;
const Timeline = (window as unknown as { ViewTimeline?: ViewTimelineConstructor }).ViewTimeline;

/** Colour, shadow and fading need repainting, so they move in tenths; the place itself follows every pixel. */
const tenth = (value: number) => String(Math.round(value * 10) / 10);

document.querySelectorAll<HTMLElement>("[data-card-deck]").forEach((deck) => {
  const pin = deck.querySelector<HTMLElement>("[data-deck-pin]");
  const cards = Array.from(pin?.querySelectorAll<HTMLElement>("ul > li") ?? []);
  if (!pin || cards.length < 2) return;

  const root = document.documentElement;
  /** Touch screens have the stops only around the deck; with a mouse they brake nothing and stay on. */
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  const fits = window.matchMedia("(max-width: 700px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
  const last = cards.length - 1;
  let request = 0;
  let near = false;
  let top = 0;
  let step = 1;
  let moves: Animation[] = [];
  let movesFor = "";
  const written = new WeakMap<HTMLElement, Record<string, string>>();

  /** Sets only what has changed since the last frame. */
  const write = (element: HTMLElement, property: string, value: string) => {
    const known = written.get(element) ?? {};
    if (known[property] === value) return;
    known[property] = value;
    written.set(element, known);
    element.style.setProperty(property, value);
  };

  /** Cards dealt so far; under 0 before the deck is pinned, over the last after it. */
  const progressNow = () => (top - deck.getBoundingClientRect().top) / step;
  const setStops = (on: boolean) => root.toggleAttribute("data-deck-stops", on);

  const draw = () => {
    request = 0;
    if (!fits.matches) return;
    const progress = clamp(progressNow(), 0, last);
    const away = awayAt(progress, cards.length);
    const dealt = sum(away);
    const front = Math.min(last, Math.round(dealt));
    const width = window.innerWidth;
    cards.forEach((card, index) => {
      const gone = away[index];
      const depth = Math.max(0, index - dealt);
      if (!moves.length) write(card, "transform", placeOf(index, away, width));
      write(card, "--deck-depth", tenth(depth));
      write(card, "--deck-lift", tenth(Math.min(1, gone * 5)));
      // A covered card shows its foot alone, and that stays plain.
      const face = card.firstElementChild as HTMLElement;
      write(face, "opacity", tenth(clamp((1 - depth) * 5, 0, 1)));
      const place = index === front ? "front" : index < front ? "away" : "under";
      if (card.dataset.deck === place) return;
      card.dataset.deck = place;
      if (place === "front") card.dispatchEvent(new Event(DECK_FRONT_EVENT));
    });
  };
  const requestDraw = () => {
    if (!request && near) request = requestAnimationFrame(draw);
  };

  const stopMoves = () => {
    moves.forEach((move) => move.cancel());
    moves = [];
    movesFor = "";
  };

  /** Hands the cards' places to the browser: from the deck reaching its pinned line to the last card lying on top. */
  const startMoves = () => {
    const wanted = [top, step, window.innerWidth].join();
    if (!Timeline || wanted === movesFor) return;
    stopMoves();
    try {
      const timeline = new Timeline({ subject: deck, axis: "block", inset: `${top}px 0px` });
      cards.forEach((card, index) => {
        moves.push(card.animate(keyframesOf(index, cards.length, window.innerWidth), {
          timeline,
          fill: "both",
          rangeStart: "exit-crossing 0px",
          rangeEnd: `exit-crossing ${last * step}px`,
        } as KeyframeAnimationOptions));
      });
      movesFor = wanted;
    } catch {
      // A browser that knows the name but not these ranges: draw() places the cards.
      stopMoves();
    }
  };

  const measure = () => {
    if (deck.hasAttribute("data-dealing") !== fits.matches) {
      deck.toggleAttribute("data-dealing", fits.matches);
      setStops(fits.matches && mouse.matches);
      if (!fits.matches) {
        stopMoves();
        cards.forEach((card) => {
          card.removeAttribute("style");
          card.firstElementChild?.removeAttribute("style");
          written.delete(card);
          written.delete(card.firstElementChild as HTMLElement);
          delete card.dataset.deck;
          card.dispatchEvent(new Event(DECK_FRONT_EVENT));
        });
      }
    }
    if (!fits.matches) return;
    deck.style.setProperty("--deck-height", `${pin.offsetHeight}px`);
    top = parseFloat(getComputedStyle(pin).top) || 0;
    step = parseFloat(getComputedStyle(deck, "::after").height) / last || 1;
    startMoves();
    draw();
  };

  // The deck's own height follows the step, which differs between a finger and a mouse.
  const sizes = new ResizeObserver(measure);
  sizes.observe(pin);
  sizes.observe(deck);
  fits.addEventListener("change", measure);
  window.addEventListener("resize", measure);
  window.addEventListener("scroll", requestDraw, { passive: true });
  new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    // Layers of their own only while the deck is on screen or about to be.
    cards.forEach((card) => (card.style.willChange = near && fits.matches ? "transform" : ""));
    requestDraw();
  }, { rootMargin: "200px 0px" }).observe(deck);

  /*
   * Touch screens. What a swipe does is mostly fixed as it starts, so the stops
   * are on while the page rests on a card with another to come, and come on
   * under the finger at the deck's ends. They never come on in mid-glide: iOS
   * then jumps to a stop as the glide ends.
   */
  let touching = false;
  let scrolled = window.scrollY;
  /** Where the visitor's last swipe led: 1 down the page, -1 up. */
  let way = 1;
  let settling = false;
  let rest: number | undefined;

  /** Whether the finger, going on this way (1 down the page, -1 up), deals a card or brings the deck in from close by. */
  const deals = () => {
    if (!near || !fits.matches) return false;
    const progress = progressNow();
    // Let go of, the last deal is settled, and the next swipe is the one that leaves the deck: it must not be braked.
    const margin = touching ? 0.01 : 0.5;
    return way > 0 ? progress > -1 && progress < last - margin : progress > margin && progress < last + 1;
  };

  /** At rest: a glide from further away may have ended between two cards, and the nearer one is brought in whole. */
  const settle = () => {
    if (touching || mouse.matches || !fits.matches) return;
    const progress = near ? progressNow() : -1;
    const within = progress > 0 && progress < last;
    const off = within ? progress - Math.round(progress - GONE / 2 + 0.5) : 0;
    settling = Math.abs(off) * step > 2;
    if (settling) {
      window.scrollBy({ top: -off * step, behavior: "smooth" });
      return;
    }
    // Below the deck they stay off whichever way it goes: the page there is an ordinary page.
    setStops(near && (way > 0 ? progress > -1 && progress < last - 0.5 : progress > 0.5 && progress < last + 0.01));
  };
  // A slow glide can pause between two scroll events, so only the browser knows for sure when it is over.
  const tellsEnd = "onscrollend" in window;
  if (tellsEnd) window.addEventListener("scrollend", settle);
  const settleSoon = () => {
    if (tellsEnd) return;
    window.clearTimeout(rest);
    if (near) rest = window.setTimeout(settle, 260);
  };
  window.addEventListener("touchstart", () => {
    touching = true;
    settling = false;
  }, { passive: true });
  ["touchend", "touchcancel"].forEach((type) => window.addEventListener(type, (event) => {
    touching = (event as TouchEvent).touches.length > 0;
    settleSoon();
  }, { passive: true }));
  window.addEventListener("scroll", () => {
    const moved = window.scrollY - scrolled;
    scrolled = window.scrollY;
    if (!moved || mouse.matches) return;
    settleSoon();
    if (settling) return;
    way = Math.sign(moved);
    const on = deals();
    if (touching || !on) setStops(on);
  }, { passive: true });

  // The keyboard reaches a card that lies under another: scroll to its turn.
  cards.forEach((card, index) => {
    card.addEventListener("focusin", (event) => {
      if (!fits.matches || card.dataset.deck === "front" || !(event.target as Element).matches(":focus-visible")) return;
      window.scrollBy({ top: deck.getBoundingClientRect().top - top + index * step, behavior: "instant" });
    });
  });
});
