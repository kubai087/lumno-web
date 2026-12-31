/*
 * Playback shared by the new tab illustrations. Server markup is always the
 * finished, readable frame each pass ends on, so reduced-motion and no-JS
 * visitors still get the whole picture; scripts only add motion on top.
 */

import { isPhone } from "../../../scripts/home-phone";
import { beforeArrival, whenArrived } from "../../../scripts/reveal-arrival";
import { glidePointer, pressPointer } from "../demo-pointer";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export class Timeline {
  private timers: number[] = [];

  at(ms: number, run: () => void) {
    this.timers.push(window.setTimeout(run, ms));
  }

  stop() {
    this.timers.forEach((timer) => window.clearTimeout(timer));
    this.timers = [];
  }
}

export type Scene = {
  /** Puts the illustration back on the first frame of a pass. */
  reset(): void;
  /** Schedules one pass and returns its length in milliseconds. */
  play(timeline: Timeline): number;
};

// Scenes that come into view together start a beat apart, in reading order,
// so their first moves never coincide.
const STAGGER = 300;
/** How long a pointer rests on a card before it replays. */
export const HOVER_INTENT = 140;
let nextStart = 0;

/**
 * Plays `scene` once, the first time `root` is mostly on screen, then rests on
 * the finished frame so the copy can be read without motion pulling the eye
 * away (the command bar cards behave the same). Hovering the card replays it;
 * a pass cut short by scrolling away starts over when the card comes back.
 *
 * Phones have no hover (see home-phone), so there a finished card replays
 * when it comes back into view (swiping the carousel back to it, say) or is
 * tapped, and `loopOnPhone` keeps a scene whose last frame says little on its
 * own (Zen's lone search box) going: it rests that many ms on the frame, then
 * replays, for as long as it stays on screen.
 *
 * Scenes place their pointer and highlights in pixels, so when the card
 * changes size (the window is resized) the frame on screen is replayed at
 * the new size; a card out of view replays when it comes back instead.
 */
export function playOnView(
  root: HTMLElement,
  scene: Scene,
  {
    threshold = 0.35,
    replayOnHover = true,
    loopOnPhone = 0,
  }: { threshold?: number; replayOnHover?: boolean; loopOnPhone?: number } = {},
) {
  // `replay` lets a control (the bookmark layout tabs) start a pass on demand.
  if (prefersReducedMotion()) return { replay() {} };
  let timeline: Timeline | null = null;
  let finished = false;
  let inView = false;

  const run = (delay: number) => {
    timeline?.stop();
    const current = new Timeline();
    timeline = current;
    finished = false;
    current.at(delay, () => {
      scene.reset();
      // One frame on the reset state, so transitions start from it.
      requestAnimationFrame(() => {
        if (timeline !== current) return;
        current.at(scene.play(current), () => {
          // Still counts as playing while it rests, so scrolling away cancels the next pass.
          if (loopOnPhone && inView && isPhone()) {
            current.at(loopOnPhone, () => run(0));
            return;
          }
          timeline = null;
          finished = true;
        });
      });
    });
  };

  // The card comes in on the first frame of the pass it is about to play.
  beforeArrival(root, () => !timeline && scene.reset());

  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (entry.isIntersecting) {
        whenArrived(root, () => {
          if (!inView || timeline || (finished && !isPhone())) return;
          const now = performance.now();
          const delay = Math.max(0, nextStart - now);
          nextStart = now + delay + STAGGER;
          run(delay);
        });
      } else if (timeline) {
        timeline.stop();
        timeline = null;
      }
    },
    { threshold },
  ).observe(root);

  // Replays once the size has settled, not on every step of a window drag.
  let width = 0;
  let settle: number | undefined;
  new ResizeObserver(([entry]) => {
    const next = Math.round(entry.contentRect.width);
    const changed = width && next !== width;
    width = next;
    if (!changed || (!timeline && !finished)) return;
    window.clearTimeout(settle);
    settle = window.setTimeout(() => {
      if (inView) {
        run(0);
      } else {
        timeline?.stop();
        timeline = null;
        finished = false;
      }
    }, 200);
  }).observe(root);

  if (replayOnHover) {
    const card = root.closest("article") || root;
    // Only for a pointer that rests on the card, not one that crosses it.
    let intent: number | undefined;
    card.addEventListener("pointerenter", (event) => {
      if ((event as PointerEvent).pointerType !== "mouse") return;
      intent = window.setTimeout(() => finished && run(0), HOVER_INTENT);
    });
    card.addEventListener("pointerleave", () => window.clearTimeout(intent));
    // On phones a tap stands in for hover; the card's own controls keep their clicks.
    card.addEventListener("click", (event) => {
      if (finished && isPhone() && !(event.target as Element).closest("a, button")) run(0);
    });
  }

  return { replay: () => run(0) };
}

/** Center of `target` in `root`'s own pixels, so the scene's scale doesn't matter. */
export function centerOf(root: HTMLElement, target: Element, dx = 0, dy = 0) {
  const base = root.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  const scale = base.width / root.offsetWidth || 1;
  return {
    x: (rect.left - base.left + rect.width / 2) / scale + dx,
    y: (rect.top - base.top + rect.height / 2) / scale + dy,
  };
}

/** Where a pointer that isn't on screen yet comes in from, relative to its first stop. */
const CURSOR_ENTRY = { x: 104, y: 92 };
const cursorGlides = new WeakMap<HTMLElement, Animation>();

/** The tip's place on screen, part-way through a glide included. */
function cursorPoint(cursor: HTMLElement) {
  const offset = new DOMMatrixReadOnly(getComputedStyle(cursor).transform);
  return {
    x: (Number.parseFloat(cursor.style.left) || 0) + offset.m41,
    y: (Number.parseFloat(cursor.style.top) || 0) + offset.m42,
  };
}

function placeCursor(cursor: HTMLElement, point: { x: number; y: number }) {
  cursorGlides.get(cursor)?.cancel();
  cursorGlides.delete(cursor);
  cursor.style.left = `${point.x.toFixed(2)}px`;
  cursor.style.top = `${point.y.toFixed(2)}px`;
}

/** Glides the pointer to a point inside its scene, from where it is or, if hidden, in from the side. */
export function moveCursor(cursor: HTMLElement, point: { x: number; y: number }, durationMs = 520) {
  const enter = cursor.dataset.visible !== "true";
  const current = cursorPoint(cursor);
  const from = enter ? CURSOR_ENTRY : { x: current.x - point.x, y: current.y - point.y };
  placeCursor(cursor, point);
  cursor.dataset.visible = "true";
  const glide = glidePointer(cursor, from, { durationMs, enter });
  cursorGlides.set(cursor, glide);
  // At rest the element's own styles hold it, so it can fade out like any other.
  glide.onfinish = () => glide.cancel();
}

export function hideCursor(cursor: HTMLElement) {
  placeCursor(cursor, cursorPoint(cursor));
  cursor.dataset.visible = "false";
}

/** A click at `at`: the arrow dips, and `target` gives with it. */
export function clickCursor(timeline: Timeline, cursor: HTMLElement, at: number, target: Element | null = null) {
  timeline.at(at, () => pressPointer(cursor.querySelector("svg")!, target));
}

/** Types `text` into `target` one character at a time; returns the end time. */
export function typeText(timeline: Timeline, target: HTMLElement, text: string, start: number, step = 120) {
  const characters = Array.from(text);
  characters.forEach((_, index) => {
    timeline.at(start + (index + 1) * step, () => {
      target.textContent = characters.slice(0, index + 1).join("");
    });
  });
  return start + characters.length * step;
}

/** Segmented tabs (.nts-tabs): moves the indicator under tab `index`. */
export function selectTab(tabs: HTMLElement, index: number, animate = true) {
  const items = Array.from(tabs.querySelectorAll<HTMLElement>(".nts-tab"));
  const indicator = tabs.querySelector<HTMLElement>(".nts-tabs__indicator");
  const tab = items[index];
  if (!tab || !indicator) return;
  if (!animate) indicator.style.transition = "none";
  indicator.style.width = `${tab.offsetWidth}px`;
  indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  setActive(items, index);
  tabs.dataset.measured = "";
  if (!animate) requestAnimationFrame(() => indicator.style.removeProperty("transition"));
}

export const setActive = (items: HTMLElement[], index: number, attribute = "active") => {
  items.forEach((item, itemIndex) => {
    item.dataset[attribute] = itemIndex === index ? "true" : "false";
  });
};
