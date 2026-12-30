/*
 * Rests the homepage's endless little motions while they are out of sight.
 *
 * One animation that never ends keeps the browser restyling, laying out and
 * repainting the page sixty times a second, wherever the visitor has scrolled:
 * the two install buttons' butterflies alone took a tenth of a laptop's main
 * thread, and far more of a phone's, for as long as the page was open.
 *
 * CSS loops pause under [data-offscreen] (styles/home.css). The mark goes on
 * elements Astro renders, never inside a React island. The butterflies are SVG
 * animations, which CSS can't pause, so their clocks are stopped here.
 */
const LOOP_HOSTS = ".hero-demo-slot, .command-bar .stage, .ai-intent-demo-slot";
const BUTTERFLIES = ".hero-install-butterfly svg";
/** Starts them again a little before they scroll into view. */
const MARGIN = "120px";

const butterflies = document.querySelectorAll<SVGSVGElement>(BUTTERFLIES);

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  butterflies.forEach((svg) => svg.pauseAnimations());
} else if (typeof IntersectionObserver === "function") {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!(target instanceof SVGSVGElement)) target.toggleAttribute("data-offscreen", !isIntersecting);
        else if (isIntersecting) target.unpauseAnimations();
        else target.pauseAnimations();
      }
    },
    { rootMargin: MARGIN },
  );
  document.querySelectorAll(LOOP_HOSTS).forEach((host) => observer.observe(host));
  butterflies.forEach((svg) => observer.observe(svg));
}
