/**
 * The line under the current tab of a row (.home-tab-line in styles/home.css).
 * It slides to the next tab; `parts` are the boxes it runs under.
 */
export function placeTabLine(row: HTMLElement, parts: Element[]) {
  const rects = parts.map((part) => part.getBoundingClientRect()).filter((rect) => rect.width > 0);
  if (!rects.length) return;
  const left = Math.min(...rects.map((rect) => rect.left));
  const right = Math.max(...rects.map((rect) => rect.right));
  row.style.setProperty("--tab-x", `${left - row.getBoundingClientRect().left + row.scrollLeft}px`);
  row.style.setProperty("--tab-w", String(right - left));
  row.dataset.measured = "";
}
