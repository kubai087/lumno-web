/*
 * The arrows of a row of cards that slides sideways: each press moves one card.
 * Used by the new tab cards (NewTabCarousel) and, on phones, the tab features
 * (UtilityCells). The row itself stays a native scroller with its own stops.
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
}
