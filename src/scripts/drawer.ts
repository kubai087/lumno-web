/*
 * Drives a native <dialog class="site-drawer"> (styles/drawer.css). It closes on
 * the backdrop, Esc, a swipe down on phones and anything marked
 * [data-drawer-close], sliding out before the dialog itself closes; the browser
 * then returns focus to what opened it.
 */
import { holdPage } from "./drawer-lock";
import { attachDrawerSwipe } from "./drawer-swipe";

/** Longer than the way out in drawer.css: closes anyway if its animation never ends (a hidden tab). */
const CLOSE_FALLBACK_MS = 400;

export function setupDrawer(dialog: HTMLDialogElement) {
  const open = () => {
    if (dialog.open) return;
    dialog.style.translate = "";
    dialog.dataset.state = "open";
    const release = holdPage();
    dialog.addEventListener("close", release, { once: true });
    dialog.showModal();
    // Focus the drawer itself, not its close button, so Safari draws no ring on a tap.
    dialog.focus({ preventScroll: true });
  };

  const close = () => {
    if (!dialog.open || dialog.dataset.state === "closed") return;
    dialog.dataset.state = "closed";
    let timer = 0;
    const finish = (event?: AnimationEvent) => {
      if (event && (event.target !== dialog || event.pseudoElement)) return;
      window.clearTimeout(timer);
      dialog.removeEventListener("animationend", finish);
      dialog.close();
    };
    dialog.addEventListener("animationend", finish);
    timer = window.setTimeout(finish, CLOSE_FALLBACK_MS);
  };

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("[data-drawer-close]")) {
      close();
      return;
    }
    // A click on the backdrop also targets the dialog, so tell it by where it landed.
    if (target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) close();
  });
  attachDrawerSwipe(dialog, close);

  return { open, close };
}
