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

/**
 * A row that moves on to its next card by itself as the page scrolls down past
 * it, a card for every quarter or so of its way up the window and never two at
 * once, however hard the swipe. The page is only read, never held, pinned or
 * moved: it scrolls as it does everywhere else.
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

  const follow = () => {
    frame = 0;
    const y = window.scrollY;
    const down = y > lastY;
    lastY = y;
    if (!down || still.matches || viewport.scrollWidth <= viewport.clientWidth + 2) return;
    const { top, height } = cards[0].getBoundingClientRect();
    // From nearly whole at the foot of the window to the top bar just touching it.
    const from = window.innerHeight - height * 0.85;
    const to = TOP_BAR - height * 0.1;
    // The first card gets its time as well, from the moment it is in view.
    if (top > from) movedAt = performance.now();
    const card = Math.min(cards.length - 1, Math.floor(((from - top) / (from - to)) * (cards.length - 1)));
    if (card <= shown || performance.now() - movedAt < PACE) return;
    movedAt = performance.now();
    shown += 1;
    scrollToCard(shown);
  };
  const onScroll = () => (frame ||= requestAnimationFrame(follow));

  const observer = new IntersectionObserver(([{ isIntersecting, boundingClientRect }]) => {
    window.removeEventListener("scroll", onScroll);
    if (isIntersecting) {
      lastY = window.scrollY;
      window.addEventListener("scroll", onScroll, { passive: true });
    } else if (shown && boundingClientRect.top > 0) {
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
    cancelAnimationFrame(frame);
  };
  const options = { passive: true, signal: taken.signal };
  let start: Touch | undefined;
  viewport.addEventListener("touchstart", (event) => (start = event.touches[0]), options);
  viewport.addEventListener("touchmove", ({ touches: [touch] }) => {
    if (!start) return;
    const across = Math.abs(touch.clientX - start.clientX);
    if (across > 8 && across > Math.abs(touch.clientY - start.clientY)) letGo();
  }, options);
  viewport.addEventListener("wheel", ({ deltaX, deltaY }) => {
    if (Math.abs(deltaX) > Math.abs(deltaY)) letGo();
  }, options);
  viewport.addEventListener("focusin", ({ target }) => {
    if ((target as Element).matches(":focus-visible")) letGo();
  }, options);
  buttons.forEach((button) => button.addEventListener("click", letGo, options));
}
