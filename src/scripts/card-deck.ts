/*
 * Cards dealt by the scroll, on phones. `[data-card-deck]` holds a pinned block
 * (`[data-deck-pin]`) with a list of cards lying on one another: while the
 * block is pinned, scrolling moves the top card off to one side along a curve
 * and the ones under it rise a place. While a finger is
 * down the scroll position says where every card is, so a card follows it.
 *
 * One swipe deals one card. On touch screens the scroll and the cards part
 * company as the finger lets go: the card goes on by itself to the place that
 * swipe has earned it, and the page glides on as the phone likes, which nobody
 * sees while the block is pinned. Once the glide is over the scroll is put on
 * that card's place, unseen too. So no card is carried off by what is left of a
 * swipe and brought back. The glide itself can't be stopped: iOS carries it on
 * through any scrollTo().
 *
 * The browser's scroll snapping (the stops are in CommandBarSection) only keeps
 * a hard swipe from gliding out of the deck. While a page can snap, an iPhone
 * brakes every swipe on it, wherever it is, and it settles how as the swipe
 * starts. So the stops are on while the page rests on a card with another to
 * come, and off everywhere else. With a mouse they brake nothing and stay on.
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
const HOLD = 0.03;
/** The part of each step by which it is gone. Over the rest the next card lies still. */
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
/** What the cards make of the scroll: they show its progress moved on by `shift`, from `low` to `high` and no further. */
type Reach = { low: number; high: number; shift: number };
const shownAt = (progress: number, { low, high, shift }: Reach) => clamp(progress + shift, low, high);

const keyframesOf = (index: number, count: number, width: number, reach: Reach): Keyframe[] => {
  const last = count - 1;
  const points = [reach.low, reach.high];
  for (let turn = 0; turn < last; turn += 1) {
    for (let point = 0; point <= CURVE_POINTS; point += 1) {
      points.push(turn + HOLD + ((GONE - HOLD) * point) / CURVE_POINTS);
    }
  }
  const scrolled = points.map((point) => point - reach.shift).filter((progress) => progress > 0 && progress < last);
  return [0, ...scrolled.sort((a, b) => a - b), last].map((progress) => ({
    offset: progress / last,
    transform: placeOf(index, awayAt(shownAt(progress, reach), count), width),
  }));
};

/** How fast a card let go of finishes, per millisecond: about a third of a second for the whole way. */
const PULL = 0.014;
/** How long, in milliseconds, the page glides on before a script's animation shows. */
const LEAD = 32;
/** Starts at the finger's speed, slows down into its place and never passes it. Gives the progress after `time` ms. */
const finishFrom = (from: number, to: number, speed: number) => {
  const left = to - from;
  const pull = Math.max(PULL, speed / left);
  return {
    at: (time: number) => to - (left + (pull * left - speed) * time) * Math.exp(-pull * time),
    duration: 7 / pull,
  };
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
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  const fits = window.matchMedia("(max-width: 700px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
  const last = cards.length - 1;
  let request = 0;
  let near = false;
  let top = 0;
  let step = 1;
  let moves: Animation[] = [];
  let movesFor = "";
  let reach: Reach = { low: 0, high: last, shift: 0 };
  /** A card let go of, on its way. */
  let finish: { at: (time: number) => number; to: number; began: number; plays: Animation[] } | undefined;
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

  /** The progress the cards show. */
  const shownNow = () =>
    finish ? finish.at(performance.now() - finish.began) : shownAt(progressNow(), reach);

  const draw = () => {
    request = 0;
    if (!fits.matches) return;
    if (finish) requestDraw();
    const progress = clamp(shownNow(), 0, last);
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
        moves.push(card.animate(keyframesOf(index, cards.length, window.innerWidth, reach), {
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
    const starts = !deck.hasAttribute("data-dealing");
    if (starts === fits.matches) {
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
    if (starts) begin();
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

  const setReach = (low: number, high: number, shift = 0) => {
    if (reach.low === low && reach.high === high && reach.shift === shift) return;
    reach = { low, high, shift };
    moves.forEach((move, index) =>
      (move.effect as KeyframeEffect).setKeyframes(keyframesOf(index, cards.length, window.innerWidth, reach)));
    requestDraw();
  };

  /** The card on top, or on its way there. */
  let card = 0;
  let touching = false;
  /** Whether the scroll under way is a finger's, and where that finger came down. */
  let swiped = false;
  let finger = { y: 0, time: 0, progress: 0, shown: 0 };
  /** Lifted before the page had told of any scrolling: whether it was a swipe shows a moment later. */
  let lifted: { y: number; time: number } | undefined;
  /** The last scroll positions, for the speed. */
  let trail: { time: number; y: number }[] = [];
  let lastY = window.scrollY;
  /** Which way the page is moving (1 down, -1 up), and which way the last swipe led. */
  let way = 1;
  let headed = 1;
  let rest: number | undefined;

  /** Until when the script's own scrolling runs, and iOS may still tell of the place before. */
  let placed = 0;
  const placing = () => performance.now() < placed;
  /**
   * To a place, never by a distance: told of an old place, a second correction
   * would come on top of the first. Between the ends nobody sees it; at them the
   * page above or below the deck shows, and moves there rather than jumps.
   */
  const goTo = (progress: number, behavior: ScrollBehavior = "instant") => {
    const off = (progress - progressNow()) * step;
    if (Math.abs(off) < 0.5) return;
    placed = performance.now() + (behavior === "smooth" ? 600 : 200);
    window.scrollTo({ top: window.scrollY + off, behavior });
  };

  const stopFinish = () => {
    finish?.plays.forEach((play) => play.cancel());
    finish = undefined;
  };

  /** Sends the cards to where `to` lies on top, starting at `speed` (cards per millisecond), whatever the scroll does meanwhile. */
  const bring = (to: number, speed = 0, from = shownNow()) => {
    if (to !== card) arrived = false;
    card = to;
    stopFinish();
    if (Math.abs(to - from) > 0.004) {
      const { at, duration } = finishFrom(from, to, speed * (to - from) > 0 ? speed : 0);
      const plays = cards.map((element, index) => element.animate(Array.from({ length: 31 }, (_, point) => ({
        offset: point / 30,
        transform: placeOf(index, awayAt(point === 30 ? to : at((point / 30) * duration), cards.length), window.innerWidth),
      })), { duration, fill: "both" }));
      const mine = { at, to, began: performance.now(), plays };
      finish = mine;
      plays[0].onfinish = () => {
        if (finish !== mine) return;
        stopFinish();
        requestDraw();
      };
    }
    setReach(to, to);
    requestDraw();
  };

  /** Starts afresh from wherever the page is: on loading, or when the deck takes the row's place. */
  const begin = () => {
    stopFinish();
    card = clamp(Math.round(progressNow()), 0, last);
    if (mouse.matches) setReach(0, last);
    else setReach(card, card);
  };

  const letGo = ({ y, time }: { y: number; time: number }) => {
    lifted = undefined;
    const progress = progressNow();
    if (reach.low === reach.high || progress > last) return;
    const far = finger.y - y;
    const [first, end] = [trail[0], trail[trail.length - 1]];
    const speed = (end && end.time > first.time ? (end.y - first.y) / (end.time - first.time) : far / Math.max(16, time - finger.time)) / step;
    const slow = Math.abs(speed) * step < 0.1;
    // A finger that hardly moved deals nothing, and one that turned back before it let go takes its card back.
    const on = slow ? Math.sign(far) : Math.sign(speed);
    const deals = Math.abs(far) > (slow ? 40 : 10) && on === Math.sign(far);
    const at = finger.progress + far / step;
    if (deals) headed = on;
    // The screen is some frames ahead of what a script is told of the scroll, so the finger says how far the cards have
    // come. Started from the place told, a card would jump back before it goes on.
    const shown = clamp(finger.shown + far / step + (deals ? speed * LEAD : 0), reach.low, reach.high);
    bring(deals ? clamp(card + on, 0, last) : card, speed, shown);
    past = deals && root.hasAttribute("data-deck-stops") && (at - card) * on < 0 ? on : undefined;
  };

  /*
   * iOS keeps a touch to itself while the page still glides, so a swipe that
   * follows at once shows only in the speed: a glide slows down all the time,
   * and one that picks up again has been given another push. So has one that
   * passes a stop, since no single swipe let go of before it gets by, and one
   * that sets out from a card at rest.
   */
  /** The way in which going on past the card means another swipe: 1, -1, 0 for either, or none. */
  let past: number | undefined;
  /** Whether the page has come to the card's own place. Going back from there is a swipe too; before that it is a stop pulling the page to itself. */
  let arrived = false;
  const passes = (progress: number) => {
    const off = progress - card;
    if (Math.abs(off) < 0.12) arrived = true;
    return past !== undefined && Math.abs(off) > 0.25 && (past === 0 || arrived || Math.sign(off) === past);
  };
  let paces: number[] = [];
  let slowest = Infinity;
  let left = 0;
  let quick = 0;
  let since = 0;
  const awaitPush = () => {
    paces = [];
    slowest = Infinity;
    quick = 0;
    since = performance.now();
  };
  const pushed = () => {
    // The speeds told jitter, and are nothing after a pause of the page itself: only several in a row count.
    const now = performance.now();
    const [first, end] = [trail[0], trail[trail.length - 1]];
    if (now - since < 120 || trail.length < 5 || end.time - first.time < 60) {
      quick = 0;
      return false;
    }
    const pace = Math.abs(end.y - first.y) / (end.time - first.time);
    paces = [...paces.slice(-3), pace];
    if (paces.length < 4) return false;
    const steady = Math.max(...paces);
    if (steady < slowest) {
      slowest = steady;
      left = 0;
    } else {
      left += Math.abs(end.y - trail[trail.length - 2].y);
    }
    quick = Math.min(...paces) > slowest * 1.5 + 0.4 ? quick + 1 : 0;
    // Clearly faster than before, or further on than a glide gets from its slowest.
    return quick > 0 || (pace > 0.3 && left > slowest * 600 + 100);
  };

  /** A glide the stops didn't brake can still run out of the deck, as when one swipe follows another at once: it leaves with every card dealt. */
  const leave = (progress: number) => {
    if (way > 0 && progress > last + 0.05 && card < last) bring(last);
    else if (way < 0 && progress < -0.05 && card > 0) bring(0);
  };

  /** The scroll is over: it is put on the place of the card on top. */
  const settle = () => {
    window.clearTimeout(rest);
    if (touching || !fits.matches || mouse.matches) return;
    if (placing()) {
      rest = window.setTimeout(settle, 220);
      return;
    }
    const progress = progressNow();
    const within = progress > -0.05 && progress < last + 0.05;
    let on = card;
    // No finger brought the page here: a link, the keyboard or the browser itself did.
    if (!swiped || !within) on = clamp(Math.round(progress), 0, last);
    // Android cancels the touch as the page starts to scroll, so there this is where the finger's card goes its way.
    else if (reach.low !== reach.high) on = clamp(Math.round(progress + reach.shift - GONE / 2 + 0.5), reach.low, reach.high);
    if (on !== card || reach.low !== reach.high) bring(on);
    if (within) goTo(card, card === 0 || card === last ? "smooth" : "instant");
    swiped = false;
    past = within ? 0 : undefined;
    trail = [];
    awaitPush();
    // On the last card the next swipe down leaves the deck, and on the first, come back to, the next one up does.
    setStops(within && card < last && (card > 0 || headed > 0));
  };
  mouse.addEventListener("change", () => {
    setStops(fits.matches && mouse.matches);
    begin();
  });
  // The browser says when the scroll is over, but Safari not always, as when a stop pulls the page back: then a pause says so.
  window.addEventListener("scrollend", settle);
  const settleSoon = () => {
    window.clearTimeout(rest);
    rest = window.setTimeout(settle, 320);
  };

  window.addEventListener("touchstart", (event) => {
    if (!fits.matches || mouse.matches || event.touches.length > 1) return;
    window.clearTimeout(rest);
    const progress = progressNow();
    const shown = shownNow();
    stopFinish();
    touching = true;
    placed = 0;
    past = undefined;
    swiped = false;
    lifted = undefined;
    trail = [];
    finger = { y: event.touches[0].clientY, time: performance.now(), progress, shown };
    // A swipe that comes in from outside brings the deck in, and moves no card however far it runs.
    if (progress < -0.35) {
      headed = 1;
      setReach(card = 0, 0);
    } else if (progress > last + 0.35) {
      headed = -1;
      setReach(card = last, last);
    }
    // Caught on its way, a card stops under the finger; the swipe counts from where it was going.
    else setReach(Math.max(0, card - 1), Math.min(last, card + 1), shown - clamp(progress, 0, last));
  }, { passive: true });
  ["touchend", "touchcancel"].forEach((type) => window.addEventListener(type, (event) => {
    if (!touching || (event as TouchEvent).touches.length) return;
    touching = false;
    awaitPush();
    if (type === "touchend") {
      const up = { y: (event as TouchEvent).changedTouches[0].clientY, time: performance.now() };
      if (swiped) letGo(up);
      else lifted = up;
    }
    // Also for a finger that lay still before it lifted, which no scrollend follows.
    settleSoon();
  }, { passive: true }));
  window.addEventListener("scroll", () => {
    if (!fits.matches || mouse.matches) return;
    if (touching || lifted) swiped = true;
    const now = performance.now();
    const y = window.scrollY;
    const moved = y - lastY;
    lastY = y;
    if (moved) way = Math.sign(moved);
    trail = [...trail.filter(({ time }) => now - time < 100), { time: now, y }];
    if (lifted) letGo(lifted);
    // A leap in one go is a link's or the browser's, not a finger's: settle() takes the page's word for the card.
    if (!touching && near && !placing() && Math.abs(moved) < step * 0.8) {
      const progress = progressNow();
      const before = trail.find(({ time }) => now - time < 80) ?? trail[0];
      const speed = now > before.time ? (y - before.y) / (now - before.time) : 0;
      if (progress > -0.35 && progress < last + 0.35 && (passes(progress) || pushed())) {
        awaitPush();
        swiped = true;
        headed = way;
        past = root.hasAttribute("data-deck-stops") ? way : undefined;
        const next = clamp(card + way, 0, last);
        if (next !== card) bring(next, speed / step);
      }
      leave(progress);
      // The last deal is settled once let go of: the next swipe leaves the deck and must not be braked.
      if (card === last && progress > last - 0.5 || card === 0 && progress < 0.5) setStops(false);
    }
    if (!touching && near) settleSoon();
  }, { passive: true });

  // The keyboard reaches a card that lies under another: scroll to its turn.
  cards.forEach((card, index) => {
    card.addEventListener("focusin", (event) => {
      if (!fits.matches || card.dataset.deck === "front" || !(event.target as Element).matches(":focus-visible")) return;
      if (!mouse.matches) bring(index);
      goTo(index);
    });
  });
});
