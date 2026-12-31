import { moveWithScroll, pageTop } from "./scroll-motion";

/*
 * The hero's painting scrolls a little slower than the page, so the meadow lies
 * behind its frame. It moves down inside the frame, into the part of the
 * painting that is cropped away above it, and never past that part's edge.
 */
const SPEED = 0.16;

const painting = document.querySelector<HTMLElement>(".hero-safari-dither");
const frame = painting?.closest<HTMLElement>(".hero-safari-visual");

if (painting && frame) {
  const begin = () => {
    moveWithScroll(painting, {
      watch: frame,
      crisp: true,
      plan: () => {
        const top = pageTop(frame);
        const end = top + frame.offsetHeight;
        // What is cropped away above the frame, less a pixel for the rounding at rest.
        const room = Math.max(0, top - pageTop(painting) - 1);
        const stops = [{ at: 0, drift: 0 }];
        // The room runs out: it waits there until enough of the frame's own top has scrolled off.
        if (SPEED * top > room) {
          stops.push({ at: room / SPEED, drift: room }, { at: (top - room) / (1 - SPEED), drift: room });
        }
        stops.push({ at: end, drift: SPEED * end });
        return {
          from: 0,
          to: end,
          keyframes: stops.map(({ at, drift }) => ({ offset: at / end, translate: `0px ${drift}px` })),
        };
      },
    });
  };

  // The opening places the painting itself.
  if (document.body.dataset.homeIntro === "complete") begin();
  else document.addEventListener("lumno:home-intro-complete", begin, { once: true });
}
