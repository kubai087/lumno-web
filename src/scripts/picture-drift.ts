/*
 * A picture behind a card scrolls a little slower than the page, so the scenery
 * lies behind its frame. `[data-picture-drift]` is the picture: it stands out
 * above and below the frame around it by the same length (`--drift`), and goes
 * from one end of that room to the other while the frame crosses the window.
 * Its place comes from the scroll position alone. The hero's painting has a
 * drift of its own (hero-drift.ts), since the opening sets where it starts.
 */
const pictures = document.querySelectorAll<HTMLElement>("[data-picture-drift]");

if (pictures.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const near = new Set<HTMLElement>();
  let request = 0;

  const draw = () => {
    request = 0;
    const screen = window.innerHeight;
    // Whole device pixels keep the dither crisp.
    const dpr = window.devicePixelRatio || 1;
    // Measured together, then moved together: one layout a frame at most.
    const places = Array.from(near, (picture) => {
      const { top, height } = picture.parentElement!.getBoundingClientRect();
      const crossed = Math.min(1, Math.max(0, (screen - top) / (screen + height)));
      return { picture, drift: (crossed * 2 - 1) * -picture.offsetTop };
    });
    places.forEach(({ picture, drift }) => {
      picture.style.translate = `0 ${Math.round(drift * dpr) / dpr}px`;
    });
  };
  const requestDraw = () => {
    if (!request && near.size) request = requestAnimationFrame(draw);
  };

  // A picture has a layer of its own only while it is on screen or about to be.
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const picture = target.querySelector<HTMLElement>(":scope > [data-picture-drift]")!;
        picture.style.willChange = isIntersecting ? "translate" : "";
        if (isIntersecting) near.add(picture);
        else near.delete(picture);
      });
      requestDraw();
    },
    { rootMargin: "200px 0px" },
  );
  pictures.forEach((picture) => watcher.observe(picture.parentElement!));

  window.addEventListener("scroll", requestDraw, { passive: true });
  window.addEventListener("resize", requestDraw);
}
