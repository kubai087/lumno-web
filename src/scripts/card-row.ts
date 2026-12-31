/*
 * The arrows of a row of cards that slides sideways: each press moves one card.
 * Used by the new tab cards (NewTabCarousel) and the small feature cards on
 * phones (UtilityCells). The row itself stays a native scroller with its own stops.
 */
interface CardRow {
  viewport: HTMLElement;
  cards: HTMLElement[];
  previous: HTMLButtonElement;
  next: HTMLButtonElement;
  /** The row's side padding, at the start and whenever its size changes. */
  onResize?: (inset: number) => void;
  /** Whether every card fits without scrolling. */
  onSync?: (fits: boolean) => void;
}

/** Returns what moves the row to a card, by its place. */
export function setupCardRow({ viewport, cards, previous, next, onResize, onSync }: CardRow) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const inset = () => parseFloat(getComputedStyle(viewport).paddingLeft) || 0;
  const leftOf = (card: HTMLElement) => card.getBoundingClientRect().left;
  const step = () => (cards[1] ? leftOf(cards[1]) - leftOf(cards[0]) : 0) || viewport.clientWidth;

  // Where a smooth scroll is heading, so quick repeated presses keep counting from there.
  let target = -1;
  let settle = 0;
  const scrollToCard = (index: number) => {
    target = Math.max(0, Math.min(cards.length - 1, index));
    const card = cards[target];
    // The card's own stop: the middle of the row, or the line its content starts on.
    const centered = getComputedStyle(card).scrollSnapAlign.includes("center");
    const rest = centered ? (viewport.clientWidth - card.offsetWidth) / 2 : inset();
    viewport.scrollTo({
      left: viewport.scrollLeft + leftOf(card) - viewport.getBoundingClientRect().left - rest,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  };

  const sync = () => {
    const max = viewport.scrollWidth - viewport.clientWidth;
    previous.disabled = viewport.scrollLeft <= 2;
    next.disabled = viewport.scrollLeft >= max - 2;
    onSync?.(max <= 2);
  };

  [previous, next].forEach((button) => {
    button.addEventListener("click", () => {
      const from = target >= 0 ? target : Math.round(viewport.scrollLeft / step());
      scrollToCard(from + (button === next ? 1 : -1));
    });
  });

  let frame = 0;
  viewport.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
      window.clearTimeout(settle);
      settle = window.setTimeout(() => (target = -1), 160);
    },
    { passive: true },
  );
  // Also reports once at the start.
  new ResizeObserver(() => {
    onResize?.(inset());
    sync();
  }).observe(viewport);

  return scrollToCard;
}

interface FollowingRow {
  viewport: HTMLElement;
  cards: HTMLElement[];
  buttons: HTMLElement[];
  scrollToCard: (index: number) => void;
}

/** Where the page's own top bar ends. */
const TOP_BAR = 84;
/** The least time between two moves, in milliseconds: a card slides in and is seen before the next one comes. */
const PACE = 700;
/** How long the first card stands in view, the page at rest, before the second comes. */
const FIRST_LOOK = 1400;
/** How far a finger or a wheel goes sideways before the row counts as taken; an upright swipe strays a little too. */
const TAKEN = 24;

/**
 * A row that moves on to its next card by itself as the page scrolls down past
 * it, evenly over its way up the window and never two at once, however hard the
 * swipe. A move that comes due just as the page stops still happens, and a page
 * that stops on the first card gets the second after a look at it. The page is
 * only read, never held, pinned or moved: it scrolls as it does everywhere else.
 * Scrolling back up leaves the row on the card it shows, and once a visitor has
 * moved the row themself it is theirs. Below the window it goes back to its
 * first card, unseen, for the next way down.
 */
export function followPage({ viewport, cards, buttons, scrollToCard }: FollowingRow) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let shown = 0;
  let movedAt = -PACE;
  let lastY = window.scrollY;
  let frame = 0;
  let due = 0;

  /** The card for where the row stands; -1 while it is not nearly whole in the window. */
  const cardInPlace = () => {
    const { top, height } = cards[0].getBoundingClientRect();
    const from = window.innerHeight - height * 0.85;
    const to = TOP_BAR + height * 0.1;
    if (top > from) return -1;
    // The first move early on the way, the last with the row still whole.
    const moves = cards.length - 1;
    const way = (from - top) / (from - to);
    return Math.min(moves, Math.max(0, Math.floor((way - 0.15) / (0.85 / moves) + 1)));
  };

  const move = () => {
    movedAt = performance.now();
    shown += 1;
    scrollToCard(shown);
  };

  const follow = () => {
    frame = 0;
    const y = window.scrollY;
    const down = y > lastY;
    if (y !== lastY) window.clearTimeout(due);
    lastY = y;
    if (!down || still.matches || viewport.scrollWidth <= viewport.clientWidth + 2) return;
    const card = cardInPlace();
    // The first card gets its time as well, from the moment it is in view.
    if (card < 0) movedAt = performance.now();
    if (card < 0 || shown >= cards.length - 1) return;
    const wait = PACE - (performance.now() - movedAt);
    if (card > shown && wait <= 0) move();
    // One move at most once the page has stopped; the next scroll clears it.
    else if (!shown) due = window.setTimeout(move, FIRST_LOOK);
    else if (card > shown) due = window.setTimeout(move, wait);
  };
  const onScroll = () => (frame ||= requestAnimationFrame(follow));

  const observer = new IntersectionObserver(([{ isIntersecting, boundingClientRect }]) => {
    window.removeEventListener("scroll", onScroll);
    if (isIntersecting) {
      lastY = window.scrollY;
      window.addEventListener("scroll", onScroll, { passive: true });
      return;
    }
    window.clearTimeout(due);
    if (shown && boundingClientRect.top > 0) {
      shown = 0;
      viewport.scrollTo({ left: 0, behavior: "instant" });
    }
  });
  observer.observe(viewport);

  const taken = new AbortController();
  const letGo = () => {
    taken.abort();
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.clearTimeout(due);
    cancelAnimationFrame(frame);
  };
  const options = { passive: true, signal: taken.signal };
  let start: Touch | undefined;
  viewport.addEventListener("touchstart", (event) => (start = event.touches[0]), options);
  viewport.addEventListener("touchmove", ({ touches: [touch] }) => {
    if (!start) return;
    const across = Math.abs(touch.clientX - start.clientX);
    if (across > TAKEN && across > Math.abs(touch.clientY - start.clientY)) letGo();
  }, options);
  // One turn of the wheel or trackpad, added up: single events stray sideways.
  let turn = { x: 0, y: 0, at: 0 };
  viewport.addEventListener("wheel", ({ deltaX, deltaY, timeStamp }) => {
    if (timeStamp - turn.at > 200) turn = { x: 0, y: 0, at: 0 };
    turn = { x: turn.x + deltaX, y: turn.y + deltaY, at: timeStamp };
    if (Math.abs(turn.x) > TAKEN && Math.abs(turn.x) > Math.abs(turn.y)) letGo();
  }, options);
  viewport.addEventListener("focusin", ({ target }) => {
    if ((target as Element).matches(":focus-visible")) letGo();
  }, options);
  buttons.forEach((button) => button.addEventListener("click", letGo, options));
}
