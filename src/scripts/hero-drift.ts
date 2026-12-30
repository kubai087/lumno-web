/*
 * The hero's painting scrolls a little slower than the page, so the meadow lies
 * behind its frame. It moves down inside the frame, into the part of the
 * painting that is cropped away above it, and never past that part's edge.
 */
const SPEED = 0.16;

const painting = document.querySelector<HTMLElement>(".hero-safari-dither");
const frame = painting?.closest<HTMLElement>(".hero-safari-visual");

if (painting && frame && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let request = 0;
  let drift = 0;

  const draw = () => {
    request = 0;
    if (document.body.dataset.homeIntro !== "complete") return;
    const { top, bottom } = frame.getBoundingClientRect();
    if (bottom < 0) return;

    // What is cropped away above the frame, plus what has scrolled off with the frame's own top.
    const cropped = top - (painting.getBoundingClientRect().top - drift);
    const room = Math.max(0, cropped) + Math.max(0, -top);
    // Whole device pixels keep the dither crisp.
    const dpr = window.devicePixelRatio || 1;
    drift = Math.floor(Math.min(room, Math.max(0, window.scrollY) * SPEED) * dpr) / dpr;
    painting.style.translate = drift ? `0 ${drift}px` : "";
  };

  const requestDraw = () => {
    if (!request) request = requestAnimationFrame(draw);
  };

  window.addEventListener("scroll", requestDraw, { passive: true });
  window.addEventListener("resize", requestDraw);
  document.addEventListener("lumno:home-intro-complete", requestDraw);
  requestDraw();
}
