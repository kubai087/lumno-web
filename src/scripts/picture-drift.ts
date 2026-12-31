import { moveWithScroll, pageTop } from "./scroll-motion";

/*
 * A picture behind a card scrolls a little slower than the page, so the scenery
 * lies behind its frame. `[data-picture-drift]` is the picture: it stands out
 * above and below the frame around it by the same length (`--drift`), and goes
 * from one end of that room to the other while the frame crosses the window.
 * The hero's painting has a drift of its own (hero-drift.ts), since the opening
 * sets where it starts.
 */
document.querySelectorAll<HTMLElement>("[data-picture-drift]").forEach((picture) => {
  const frame = picture.parentElement!;
  moveWithScroll(picture, {
    watch: frame,
    crisp: true,
    plan: () => {
      const top = pageTop(frame);
      const drift = -picture.offsetTop;
      return {
        from: top - window.innerHeight,
        to: top + frame.offsetHeight,
        keyframes: [{ translate: `0px ${-drift}px` }, { translate: `0px ${drift}px` }],
      };
    },
  });
});
