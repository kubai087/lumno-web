/*
 * The new tab drawings and screenshots show the visitor's own time, as the
 * extension does: every [data-live-clock] is set when the page loads and turns
 * with the minute.
 */
import { clockText } from "../lib/clock-text";

let timer = 0;

function showTime() {
  window.clearTimeout(timer);
  const now = new Date();
  const time = clockText(now);
  document.querySelectorAll<HTMLElement>("[data-live-clock]").forEach((clock) => {
    if (clock.textContent !== time) clock.textContent = time;
    if (clock instanceof HTMLTimeElement) clock.dateTime = time;
  });
  timer = window.setTimeout(showTime, 60_000 - (now.getTime() % 60_000));
}

showTime();
// Timers stand still while the page is hidden or the computer sleeps.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) showTime();
});
