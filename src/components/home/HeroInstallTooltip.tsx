import { useEffect, useState } from "react";
import type { InstallStore } from "../../lib/site-links";
import { SettingsButton } from "../extension-settings/SettingsKit";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import "./hero-install-tooltip.css";
import { WING_OPEN, WING_REST } from "../../lib/butterfly";

const BROWSER_LOGOS: ReadonlyArray<{
  name: string;
  src: string;
}> = [
  { name: "Chrome", src: "/assets/browser-logos/chrome.webp" },
  { name: "Edge", src: "/assets/browser-logos/edge.webp" },
  { name: "Perplexity Comet", src: "/assets/browser-logos/comet.webp" },
  { name: "Dia", src: "/assets/browser-logos/dia.webp" },
  { name: "Brave", src: "/assets/browser-logos/brave.webp" },
  { name: "Opera", src: "/assets/browser-logos/opera.webp" },
];
const FIREFOX_LOGO = { name: "Firefox", src: "/assets/browser-logos/firefox.webp" };

const STORE_ICON_CLASSES: Record<InstallStore, string> = {
  chrome: "ri-chrome-fill",
  edge: "ri-edge-new-fill",
  firefox: "ri-firefox-fill",
};
const STORE_ANALYTICS_EVENTS: Record<InstallStore, string> = {
  chrome: "open_chrome_web_store",
  edge: "open_edge_addons",
  firefox: "open_firefox_addons",
};

const BUTTERFLY_PATH_VALUES = `${WING_OPEN};${WING_REST};${WING_OPEN}`;

const HERO_BUTTERFLY_MARK = (
  <span className="hero-install-butterfly" aria-hidden="true">
    <span className="hero-install-butterfly-wing hero-install-butterfly-wing-back">
      <svg viewBox="0 0 23 25" fill="none" focusable="false">
        <path fill="currentColor" d={WING_REST}>
          <animate
            attributeName="d"
            dur="2800ms"
            begin="120ms"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            values={BUTTERFLY_PATH_VALUES}
          />
        </path>
      </svg>
    </span>
    <span className="hero-install-butterfly-wing hero-install-butterfly-wing-front">
      <svg viewBox="0 0 23 25" fill="none" focusable="false">
        <path fill="currentColor" d={WING_REST}>
          <animate
            attributeName="d"
            dur="2800ms"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            values={BUTTERFLY_PATH_VALUES}
          />
          <animateTransform
            attributeName="transform"
            type="rotate"
            dur="2800ms"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;0.5;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            values="-1.5 5.5 15.5;0 5.5 15.5;-1.5 5.5 15.5"
          />
        </path>
      </svg>
    </span>
  </span>
);

interface Props {
  label: string;
  ariaLabels: Record<InstallStore, string>;
  hrefs: Record<InstallStore, string>;
  tooltipLabel: string;
  /** The hero's button keeps the default id: the nav install pill watches it scroll away. */
  id?: string;
  analyticsLabel?: string;
  /** Adds Firefox after Edge once Firefox Add-ons lists Lumno. */
  showFirefox?: boolean;
}

export function HeroInstallTooltip({
  label,
  ariaLabels,
  hrefs,
  tooltipLabel,
  id = "hero-install-primary",
  analyticsLabel = "home_hero_install",
  showFirefox = false,
}: Props) {
  const browserLogos = showFirefox
    ? BROWSER_LOGOS.flatMap((logo) => (logo.name === "Edge" ? [logo, FIREFOX_LOGO] : [logo]))
    : BROWSER_LOGOS;
  // The server HTML links the Chrome Web Store; the homepage's head script names the visitor's
  // store on <html data-install-store> (Edge, or Firefox once listed), which the link follows here.
  // The icon follows the same attribute in CSS, so it is right from the first paint.
  const [store, setStore] = useState<InstallStore>("chrome");
  useEffect(() => {
    const picked = document.documentElement.dataset.installStore;
    if (picked === "edge" || (picked === "firefox" && showFirefox)) setStore(picked);
  }, [showFirefox]);
  const stores: InstallStore[] = showFirefox ? ["chrome", "edge", "firefox"] : ["chrome", "edge"];
  return (
    <TooltipProvider delayDuration={180} skipDelayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <SettingsButton
            as="a"
            id={id}
            variant="primary"
            className="hero-actions-button"
            href={hrefs[store]}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={ariaLabels[store]}
            data-analytics-event={STORE_ANALYTICS_EVENTS[store]}
            data-analytics-category="conversion"
            data-analytics-label={analyticsLabel}
          >
            {stores.map((iconStore) => (
              <i
                className={`${STORE_ICON_CLASSES[iconStore]} hero-install-store-icon`}
                data-store={iconStore}
                aria-hidden="true"
                key={iconStore}
              />
            ))}
            {label}
            {HERO_BUTTERFLY_MARK}
          </SettingsButton>
        </TooltipTrigger>
        <TooltipContent
          side="bottom"
          align="start"
          sideOffset={10}
          collisionPadding={12}
        >
          <div className="hero-browser-tooltip-content">
            <p className="hero-browser-tooltip-label">{tooltipLabel}</p>
            <ul className="hero-browser-tooltip-logos" aria-label={tooltipLabel}>
              {browserLogos.map(({ name, src }) => (
                <li
                  className="hero-browser-tooltip-logo"
                  data-browser-logo={name}
                  key={name}
                >
                  <img src={src} alt={name} width="24" height="24" />
                </li>
              ))}
              <li className="hero-browser-tooltip-more" aria-hidden="true">
                …
              </li>
            </ul>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
