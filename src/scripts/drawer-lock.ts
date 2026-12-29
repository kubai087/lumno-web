/*
 * Holds the page still behind an open drawer. The page keeps a strip free for
 * its scrollbar (scrollbar-gutter), which nothing can paint into, so a drawer
 * and its backdrop would stop short of the screen's edge. While a drawer is
 * open the strip is given up and the page is padded by its width instead, so
 * nothing on it moves (html[data-drawer-open] in styles/drawer.css).
 */
let holders = 0;

/** Returns the function that lets the page go again. */
export function holdPage() {
  const root = document.documentElement;
  if (holders === 0) {
    root.style.setProperty("--page-scrollbar", `${window.innerWidth - root.getBoundingClientRect().width}px`);
    root.dataset.drawerOpen = "";
  }
  holders += 1;
  let held = true;
  return () => {
    if (!held) return;
    held = false;
    holders -= 1;
    if (holders > 0) return;
    delete root.dataset.drawerOpen;
    root.style.removeProperty("--page-scrollbar");
  };
}
