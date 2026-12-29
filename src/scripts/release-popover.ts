/*
 * The homepage's latest-release pill (ReleasePopover.astro) opens the notes in
 * a drawer (drawer.ts). Opening a release once rests the pill's sweep.
 * The pill steps aside while the footer (and, on phones, the hero) is on screen.
 */
import { setupDrawer } from "./drawer";

const SEEN_KEY = "lumno:release-popover-seen";

function enhanceReleasePopover(root: HTMLElement) {
  const trigger = root.querySelector<HTMLElement>(".release-popover-trigger");
  const panel = root.querySelector<HTMLDialogElement>(".release-popover-panel");
  if (!trigger || !panel) return;

  const version = root.dataset.version || "";
  try {
    if (version && localStorage.getItem(SEEN_KEY) === version) root.dataset.seen = "";
  } catch {}

  const drawer = setupDrawer(panel);
  trigger.addEventListener("click", () => {
    drawer.open();
    trigger.setAttribute("aria-expanded", "true");
    root.dataset.seen = "";
    try {
      localStorage.setItem(SEEN_KEY, version);
    } catch {}
  });
  panel.addEventListener("close", () => trigger.setAttribute("aria-expanded", "false"));

  // data-footer-visible / data-hero-visible; the stylesheet decides where each one hides the pill.
  if ("IntersectionObserver" in window) {
    const watch = (selector: string, key: "footerVisible" | "heroVisible") => {
      const target = document.querySelector(selector);
      if (!target) return;
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) root.dataset[key] = "";
        else delete root.dataset[key];
      }).observe(target);
    };
    watch(".site-footer", "footerVisible");
    watch(".hero-section", "heroVisible");
  }
}

document.querySelectorAll<HTMLElement>("[data-release-popover]").forEach(enhanceReleasePopover);
