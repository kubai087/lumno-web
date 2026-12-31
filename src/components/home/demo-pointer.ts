/*
 * The pointer every homepage demo shares: a triangle mirrored about its 45deg
 * axis, tip at (2, 2) of the view box. The edge is a hard offset stroke, which
 * keeps the white outline readable on white panels without a blur filter.
 * The dark theme swaps body and outline (styles/home.css).
 */
export const POINTER_VIEW_BOX = "0 0 22 22";
export const POINTER_PATH = "M2 2 L19 8.2 L10.4 10.4 L8.2 19 Z";
export const POINTER_LAYERS = [
  { className: "demo-pointer-edge", fill: "none", stroke: "rgba(15, 23, 42, 0.2)", strokeWidth: 3.4, transform: "translate(0 0.5)" },
  { className: "demo-pointer-outline", fill: "none", stroke: "#fff", strokeWidth: 2.6, transform: undefined },
  { className: "demo-pointer-body", fill: "#16181d", stroke: "#16181d", strokeWidth: 0.6, transform: undefined },
] as const;

export interface PointerPoint {
  x: number;
  y: number;
}

/** Leaves quickly and brakes late, like a hand that knows where it is going. */
const GLIDE_EASING = "cubic-bezier(0.45, 0.05, 0.1, 1)";
const GLIDE_SAMPLES = 24;
/** How far the path bows off the straight line, as a share of its length. */
const GLIDE_BOW = 0.14;

/** A point of the glide that ends at (0, 0), `progress` of the way along its arc. */
export function glidePoint(from: PointerPoint, progress: number): PointerPoint {
  const rest = 1 - progress;
  const control = {
    x: from.x / 2 + from.y * GLIDE_BOW,
    y: from.y / 2 - from.x * GLIDE_BOW,
  };
  return {
    x: rest * rest * from.x + 2 * rest * progress * control.x,
    y: rest * rest * from.y + 2 * rest * progress * control.y,
  };
}

/** Glides `pointer` along an arc from an offset to its resting place; `enter` also fades it in. */
export function glidePointer(
  pointer: HTMLElement,
  from: PointerPoint,
  { durationMs, enter = false }: { durationMs: number; enter?: boolean },
): Animation {
  const keyframes = Array.from({ length: GLIDE_SAMPLES + 1 }, (_, index): Keyframe => {
    const progress = index / GLIDE_SAMPLES;
    const point = glidePoint(from, progress);
    return {
      opacity: enter ? Math.min(1, progress * 5) : 1,
      transform: `translate3d(${point.x.toFixed(2)}px, ${point.y.toFixed(2)}px, 0)`,
    };
  });
  return pointer.animate(keyframes, { duration: durationMs, easing: GLIDE_EASING, fill: "both" });
}

/** A click: the arrow dips at its tip, and what it points at gives slightly. */
export function pressPointer(arrow: Element, target: Element | null) {
  const timing: KeyframeAnimationOptions = { duration: 220, easing: "ease-out" };
  arrow.animate([{ scale: "1" }, { scale: "0.8", offset: 0.35 }, { scale: "1" }], timing);
  target?.animate([{ scale: "1" }, { scale: "0.985", offset: 0.35 }, { scale: "1" }], timing);
}
