/*
 * Compiles the GPU programs of the effects further down the homepage in the
 * still moment after the intro has settled, before the visitor scrolls.
 *
 * A browser builds a GPU program the first time it draws an effect, and holds
 * every frame until that is done. Scrolling down the page for the first time
 * met a new effect every few hundred pixels and stuttered at each one. Drawing
 * each of them once beforehand, too faint to see, gets that over with.
 * Browsers keep the programs on disk, so only visits that play the intro do this.
 *
 * Which program a browser picks depends on exact radii, colours and shapes, so
 * the samples copy the computed style of the real elements. An element that is
 * gone is passed over; an effect missing here costs one short pause while scrolling.
 */

const COPIED_PROPERTIES = [
  "background-color", "background-image", "background-size", "background-position", "background-repeat",
  "background-origin", "background-clip", "border-top", "border-right", "border-bottom", "border-left",
  "border-radius", "corner-shape", "box-shadow", "filter", "backdrop-filter", "-webkit-backdrop-filter",
  "mask-image", "mask-size", "color", "fill",
];

const SAMPLE_MAX_WIDTH = 360;
const SAMPLE_MAX_HEIGHT = 150;
const SAMPLE_ROWS = 5;
/** Drawn, unlike at 0, but too faint to see. */
const SAMPLE_OPACITY = "0.004";
/** Long enough for the browser to get them on screen; taking them away earlier cancels the work. */
const SAMPLES_SHOWN_MS = 1000;
/** By then the hero's buttons and results have come in and its cursor has arrived; its next scene is seconds away. */
const HERO_SETTLED_MS = 600;
const SCROLL_PAUSE_MS = 200;
/** A few at a time: each batch holds up a few frames of a still page, where all of them at once would freeze it. */
const SAMPLES_PER_BATCH = 2;
const BATCH_INTERVAL_MS = 120;

function copyStyle(selector: string, { withContents = false, fullSize = false } = {}) {
  const source = document.querySelector<HTMLElement>(selector);
  if (!source) return null;
  const style = getComputedStyle(source);
  const copy = document.createElement("div");
  for (const property of COPIED_PROPERTIES) copy.style.setProperty(property, style.getPropertyValue(property));
  const rect = source.getBoundingClientRect();
  copy.style.width = `${Math.min(rect.width || 40, fullSize ? Infinity : SAMPLE_MAX_WIDTH)}px`;
  copy.style.height = `${Math.min(rect.height || 40, fullSize ? Infinity : SAMPLE_MAX_HEIGHT)}px`;
  if (withContents) copy.innerHTML = source.innerHTML;
  return copy;
}

function wrap(child: HTMLElement, style = "") {
  const box = document.createElement("div");
  box.style.cssText = style;
  box.append(child);
  return box;
}

/** The header once it floats over the page; it rests clear at the top, so its glass can't be copied from it. */
function floatingHeader() {
  const nav = document.querySelector(".top-nav");
  if (!nav) return null;
  const copy = document.createElement("div");
  copy.className = "effect-warmup__nav";
  copy.style.cssText = `position:absolute;height:58px;border:1px solid;border-radius:29px;--lumno-corner-shape:round;width:${nav.getBoundingClientRect().width}px`;
  return copy;
}

/** A drop shadow on something that moves between whole pixels, as the demo cursors do. */
function movingOutline(selector: string) {
  const copy = copyStyle(selector, { withContents: true });
  if (!copy) return null;
  copy.style.willChange = "transform, filter";
  copy.style.transform = "translate(0.3px, 0.4px) scale(0.93)";
  return wrap(copy);
}

/** The install button while its panel rises: off the pixel grid, its gradient is clipped to the pill. */
function risingButton() {
  const source = document.querySelector(".final-cta .lumno-settings-button");
  if (!source) return null;
  const copy = document.createElement("div");
  copy.className = source.className;
  copy.style.cssText = "display:block;width:150px;height:42px;transform:translate(0.3px,0.3px)";
  return wrap(copy);
}

/** Frosted glass inside a rounded, clipped frame. */
function clippedGlass() {
  const glass = document.createElement("div");
  glass.style.cssText = "will-change:transform;width:90px;height:60px;border-radius:9px;background:#eee;backdrop-filter:blur(14px)";
  return wrap(glass, "width:80px;height:50px;overflow:hidden;border-radius:12px;background:#fff");
}

/** Single-colour site icons are multiplied onto their tile. */
function blendedIcon() {
  const source = document.querySelector<HTMLImageElement>(".nts-shortcut[data-bare][data-mono] img");
  if (!source) return null;
  const icon = source.cloneNode() as HTMLImageElement;
  icon.loading = "eager";
  icon.style.cssText = "width:26px;height:26px;mix-blend-mode:multiply";
  return wrap(icon, "width:40px;height:40px;background:#fff");
}

/** A new tab screenshot from the tilted wall. With `curved`, among curved shapes, which the browser draws another way. */
function tiltedScreenshot(curved: boolean) {
  const source = document.querySelector<HTMLImageElement>(".hero-parallax__row img");
  if (!source) return null;
  const image = source.cloneNode() as HTMLImageElement;
  image.loading = "eager";
  image.removeAttribute("class");
  image.style.cssText = "display:block;width:224px;height:140px;transform:rotate(3deg)";
  const box = wrap(image, "width:224px;height:140px");
  if (curved) box.insertAdjacentHTML("beforeend", '<svg width="20" height="20"><path d="M2 2C9 0 20 9 18 18L4 12Z"/></svg>');
  return box;
}

/** Frosted glass that is partly off the screen, as when it scrolls in. */
function enteringGlass(selector: string) {
  const copy = copyStyle(selector, { fullSize: true });
  if (!copy) return null;
  copy.style.position = "absolute";
  copy.style.left = "20px";
  copy.style.bottom = "-24px";
  return copy;
}

/** Frosted glass that runs past the edge of its card while the card rises off the pixel grid. */
function croppedGlass(selector: string) {
  const copy = copyStyle(selector, { fullSize: true });
  if (!copy) return null;
  const card = wrap(copy, "width:240px;height:28px;overflow:hidden;border-radius:12px;transform:translate(0.3px,0.4px)");
  copy.style.willChange = "transform";
  return wrap(card);
}

/** In page order, so a visitor who scrolls early has the nearest effects ready. */
const SAMPLES: Array<() => HTMLElement | null> = [
  floatingHeader,
  () => copyStyle(".bento-cell.home-card"),
  () => copyStyle(".bento-cell .ov"),
  () => copyStyle(".ai-intent-demo__window", { fullSize: true }),
  () => copyStyle(".ai-intent-demo__page", { fullSize: true }),
  () => copyStyle(".ai-intent-demo__material"),
  clippedGlass,
  () => movingOutline(".ai-intent-demo__caret"),
  () => movingOutline(".ai-intent-demo__arrow"),
  () => tiltedScreenshot(false),
  () => tiltedScreenshot(true),
  () => copyStyle(".nt-mock__search"),
  () => enteringGlass(".nts-search"),
  () => croppedGlass(".bm-bar"),
  () => copyStyle(".chrome-review-card"),
  () => copyStyle(".nts-menu"),
  () => copyStyle(".nts-card"),
  blendedIcon,
  () => copyStyle(".ua-lp__window"),
  risingButton,
];

function drawSample(layer: HTMLElement, sample: HTMLElement) {
  // One layer each, so a sample is drawn the way it is on the page and not together with its neighbours.
  if (!sample.style.willChange) sample.style.willChange = "transform";
  sample.style.opacity = SAMPLE_OPACITY;
  // Spread down the screen: faint as they are, a pile of them would lighten the text below.
  if (!sample.style.bottom) sample.style.top = `${(layer.childElementCount % SAMPLE_ROWS) * SAMPLE_MAX_HEIGHT}px`;
  layer.append(sample);
}

/** Starts once the intro has settled, and pauses while the page scrolls, so nothing on screen is held up. */
export function warmUpEffects() {
  if (!document.documentElement.hasAttribute("data-home-intro-js")) return;
  const queue = [...SAMPLES];
  const layer = document.createElement("div");
  layer.className = "effect-warmup";
  layer.setAttribute("aria-hidden", "true");
  let timer = 0;

  const drawNext = () => {
    for (const make of queue.splice(0, SAMPLES_PER_BATCH)) {
      const sample = make();
      if (sample) drawSample(layer, sample);
    }
    if (queue.length) {
      timer = window.setTimeout(drawNext, BATCH_INTERVAL_MS);
      return;
    }
    window.removeEventListener("scroll", waitForStillness);
    window.setTimeout(() => layer.remove(), SAMPLES_SHOWN_MS);
  };
  const drawAfter = (delay: number) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(drawNext, delay);
  };
  const waitForStillness = () => drawAfter(SCROLL_PAUSE_MS);

  document.addEventListener("lumno:home-intro-complete", () => {
    document.body.append(layer);
    window.addEventListener("scroll", waitForStillness, { passive: true });
    drawAfter(HERO_SETTLED_MS);
  }, { once: true });
}
