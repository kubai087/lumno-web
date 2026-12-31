/*
 * Motion that belongs to a stretch of the page's scroll. Where the browser has
 * scroll timelines it moves the element itself, in step with the page: Safari
 * holds scripts to about 60 frames a second, also on a 120 Hz screen, and a
 * picture placed by a script then lags the page and jumps back. Elsewhere a
 * script takes the same animation through its stretch.
 *
 * For Safari to keep an animation off the main thread it may only change
 * `translate`, `transform` or `opacity`, and not in steps.
 */
export interface ScrollStretch {
  /** Page scroll, in px, at the first and the last keyframe. */
  from: number;
  to: number;
  keyframes: Keyframe[];
  easing?: string;
  /** `backwards` leaves the element alone past the end. */
  fill?: FillMode;
}

interface ScrollMotionOptions {
  /** Read again when the page's layout changes. Measure with `pageTop`: the motion itself must not count. */
  plan: () => ScrollStretch | null;
  /** The element has its animation, and so a layer, while this one is within a screen of the window. */
  watch: Element;
  /** Plays once: past the end it keeps its last frame when the page scrolls back. */
  once?: boolean;
  /** At rest it stands on whole device pixels, which a dithered picture needs to be sharp. */
  crisp?: boolean;
}

interface Motion extends ScrollMotionOptions {
  element: HTMLElement;
  near: boolean;
  done: boolean;
  stretch: ScrollStretch | null;
  key: string;
  animation: Animation | null;
}

type TimelineOptions = KeyframeAnimationOptions & { timeline?: AnimationTimeline; rangeStart?: string; rangeEnd?: string };
type TimelineWindow = Window & {
  ScrollTimeline?: new (options: { source: Element; axis: "block" }) => AnimationTimeline;
};

const REST_MS = 120;

const motions = new Set<Motion>();
let timeline: AnimationTimeline | null = null;
let watcher: IntersectionObserver | null = null;
let measureFrame = 0;
let scrollFrame = 0;
let restTimer: number | undefined;

/** Top of `element` in page coordinates from layout boxes, so transforms on it or above it don't count. */
export function pageTop(element: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return top;
}

const place = ({ animation, stretch }: Motion) => {
  if (timeline || !animation || !stretch) return;
  animation.currentTime = Math.min(1, Math.max(0, (window.scrollY - stretch.from) / (stretch.to - stretch.from)));
};

/** Measured together, then started together: one layout at most. */
const measure = () => {
  measureFrame = 0;
  const plans = Array.from(motions, (motion) => ({ motion, stretch: motion.near && !motion.done ? motion.plan() : null }));
  plans.forEach(({ motion, stretch }) => {
    const key = stretch ? JSON.stringify(stretch) : "";
    if (key === motion.key) return;
    motion.animation?.cancel();
    Object.assign(motion, { key, stretch, animation: null });
    if (!stretch) return;
    const options: TimelineOptions = { fill: stretch.fill ?? "both", easing: stretch.easing ?? "linear" };
    if (timeline) Object.assign(options, { timeline, rangeStart: `${stretch.from}px`, rangeEnd: `${stretch.to}px` });
    else options.duration = 1;
    motion.animation = motion.element.animate(stretch.keyframes, options);
    if (!timeline) motion.animation.pause();
    place(motion);
  });
  onScroll();
};
const requestMeasure = () => {
  if (!measureFrame) measureFrame = requestAnimationFrame(measure);
};

const sharpen = () => {
  const dpr = window.devicePixelRatio || 1;
  const places = Array.from(motions)
    .filter(({ crisp, animation }) => crisp && animation)
    .map(({ element }) => ({ element, y: parseFloat(getComputedStyle(element).translate.split(" ")[1] ?? "0") || 0 }));
  places.forEach(({ element, y }) => {
    element.style.transform = `translateY(${(Math.round(y * dpr) / dpr - y).toFixed(4)}px)`;
  });
};

const step = () => {
  scrollFrame = 0;
  motions.forEach((motion) => {
    place(motion);
    const { once, stretch, animation, element } = motion;
    if (!once || !stretch || !animation || window.scrollY < stretch.to) return;
    Object.assign(element.style, stretch.keyframes[stretch.keyframes.length - 1]);
    animation.cancel();
    Object.assign(motion, { done: true, stretch: null, animation: null, key: "" });
  });
};
function onScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(step);
  window.clearTimeout(restTimer);
  restTimer = window.setTimeout(sharpen, REST_MS);
}

const start = () => {
  const { ScrollTimeline } = window as TimelineWindow;
  if (ScrollTimeline) timeline = new ScrollTimeline({ source: document.documentElement, axis: "block" });
  watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        motions.forEach((motion) => {
          if (motion.watch === target) motion.near = isIntersecting;
        });
      });
      requestMeasure();
    },
    { rootMargin: "100% 0px" },
  );
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", requestMeasure);
  // Fonts, images and late sections move everything under them.
  new ResizeObserver(requestMeasure).observe(document.body);
};

/** Moves `element` over a stretch of the scroll. Still under reduced motion. Returns a function that ends it. */
export function moveWithScroll(element: HTMLElement, options: ScrollMotionOptions) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  if (!watcher) start();
  const motion: Motion = { ...options, element, near: false, done: false, stretch: null, key: "", animation: null };
  motions.add(motion);
  watcher!.observe(options.watch);
  return () => {
    motion.animation?.cancel();
    motions.delete(motion);
    if (!Array.from(motions).some(({ watch }) => watch === options.watch)) watcher!.unobserve(options.watch);
  };
}
