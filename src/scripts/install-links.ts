/*
 * The install buttons (HeroInstallTooltip.tsx): their link follows the visitor's store,
 * named on <html data-install-store> by the homepage's head script, and a mouse resting on
 * one, or the keyboard, shows the browsers Lumno runs in.
 */
type StoreLink = { href: string; label: string; event: string };

const SHOW_DELAY_MS = 180;
const LEAVE_MS = 120;
const GAP = 10;
const EDGE = 12;

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

document.querySelectorAll<HTMLAnchorElement>("[data-install-links]").forEach((button) => {
  const links = JSON.parse(button.dataset.installLinks || "{}") as Record<string, StoreLink>;
  const link = links[document.documentElement.dataset.installStore || ""];
  if (link) {
    button.href = link.href;
    button.setAttribute("aria-label", link.label);
    button.dataset.analyticsEvent = link.event;
  }

  const template = document.querySelector<HTMLTemplateElement>(`template[data-install-tip="${button.id}"]`);
  const source = template?.content.firstElementChild;
  if (!source) return;
  let tip: HTMLElement | null = null;
  let timer = 0;

  const place = (element: HTMLElement) => {
    const box = button.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = element;
    const page = document.documentElement;
    const below = box.bottom + GAP + height + EDGE <= page.clientHeight || box.top < GAP + height + EDGE;
    const left = clamp(box.left, EDGE, Math.max(EDGE, page.clientWidth - EDGE - width));
    element.dataset.side = below ? "bottom" : "top";
    element.style.left = `${left}px`;
    element.style.top = `${below ? box.bottom + GAP : box.top - GAP - height}px`;
    element.style.setProperty("--tip-arrow", `${clamp(box.left + box.width / 2 - left, 16, width - 16)}px`);
  };

  const hide = () => {
    window.clearTimeout(timer);
    const leaving = tip;
    if (!leaving) return;
    tip = null;
    leaving.dataset.state = "closed";
    button.removeAttribute("aria-describedby");
    window.removeEventListener("scroll", hide);
    document.removeEventListener("keydown", hideOnEscape);
    window.setTimeout(() => leaving.remove(), LEAVE_MS);
  };
  const hideOnEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape") hide();
  };
  const show = () => {
    window.clearTimeout(timer);
    if (tip) return;
    tip = source.cloneNode(true) as HTMLElement;
    tip.id = `${button.id}-tip`;
    tip.dataset.state = "open";
    document.body.append(tip);
    place(tip);
    button.setAttribute("aria-describedby", tip.id);
    window.addEventListener("scroll", hide, { passive: true });
    document.addEventListener("keydown", hideOnEscape);
  };

  button.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(timer);
    timer = window.setTimeout(show, SHOW_DELAY_MS);
  });
  button.addEventListener("pointerleave", hide);
  button.addEventListener("pointerdown", hide);
  button.addEventListener("focus", () => {
    if (button.matches(":focus-visible")) show();
  });
  button.addEventListener("blur", hide);
});
