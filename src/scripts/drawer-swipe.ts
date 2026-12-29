/*
 * Swipe down to close, for a drawer on a phone (styles/drawer.css), where it
 * comes from the bottom edge. A list inside scrolls first: the drawer follows
 * the finger only once whatever is under it is back at its top.
 */
const PHONE = "(max-width: 760px)";
const CLOSE_DISTANCE = 96;
/** px per ms: a quick flick closes it from a shorter pull. */
const CLOSE_SPEED = 0.5;

function scrolledUnder(target: EventTarget | null, drawer: HTMLElement) {
  for (let node = target instanceof Element ? target : null; node && node !== drawer; node = node.parentElement) {
    if (node.scrollTop > 0) return true;
  }
  return false;
}

/** Returns a function that takes the listeners off again. */
export function attachDrawerSwipe(drawer: HTMLElement, close: () => void) {
  let start: { x: number; y: number; time: number } | null = null;
  let distance = 0;
  let dragging = false;

  const settle = () => {
    if (!dragging) return;
    drawer.animate({ translate: [`0 ${distance}px`, "0 0"] }, { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    drawer.style.translate = "";
  };

  const onStart = (event: TouchEvent) => {
    dragging = false;
    distance = 0;
    const touch = event.touches[0];
    start = event.touches.length === 1 && window.matchMedia(PHONE).matches && !scrolledUnder(event.target, drawer)
      ? { x: touch.clientX, y: touch.clientY, time: event.timeStamp }
      : null;
  };

  const onMove = (event: TouchEvent) => {
    if (!start) return;
    const x = event.touches[0].clientX - start.x;
    const y = event.touches[0].clientY - start.y;
    if (!dragging) {
      if (Math.abs(x) < 6 && Math.abs(y) < 6) return;
      // Up or sideways belongs to the content.
      if (y <= 0 || Math.abs(x) > y) {
        start = null;
        return;
      }
      dragging = true;
    }
    if (event.cancelable) event.preventDefault();
    distance = Math.max(0, y);
    drawer.style.translate = `0 ${distance}px`;
  };

  const onEnd = (event: TouchEvent) => {
    if (start && dragging) {
      const speed = distance / Math.max(1, event.timeStamp - start.time);
      if (event.type === "touchend" && (distance > CLOSE_DISTANCE || (distance > 24 && speed > CLOSE_SPEED))) close();
      else settle();
    }
    start = null;
    dragging = false;
  };

  drawer.addEventListener("touchstart", onStart, { passive: true });
  drawer.addEventListener("touchmove", onMove, { passive: false });
  drawer.addEventListener("touchend", onEnd);
  drawer.addEventListener("touchcancel", onEnd);
  return () => {
    drawer.removeEventListener("touchstart", onStart);
    drawer.removeEventListener("touchmove", onMove);
    drawer.removeEventListener("touchend", onEnd);
    drawer.removeEventListener("touchcancel", onEnd);
  };
}
