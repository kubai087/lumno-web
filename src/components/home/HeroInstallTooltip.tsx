import { BROWSER_LOGOS } from "../../lib/browser-logos";
import type { InstallStore } from "../../lib/site-links";
import { SettingsButton } from "../extension-settings/SettingsKit";
import "../ui/tooltip.css";
import "./hero-install-tooltip.css";
import { WING_OPEN, WING_REST } from "../../lib/butterfly";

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
  /** The facts line's caption and browsers, so both say the same. */
  browsersLabel: string;
  browserNames: string[];
  /** The hero's button keeps the default id: the nav install pill watches it scroll away. */
  id?: string;
  analyticsLabel?: string;
  /** Links Firefox visitors to Firefox Add-ons, once it lists Lumno. */
  showFirefox?: boolean;
}

/*
 * Static HTML: scripts/install-links.ts points the link at the visitor's store and shows
 * the template as a tooltip.
 */
export function HeroInstallTooltip({
  label,
  ariaLabels,
  hrefs,
  browsersLabel,
  browserNames,
  id = "hero-install-primary",
  analyticsLabel = "home_hero_install",
  showFirefox = false,
}: Props) {
  const browsersWithLogo = browserNames.filter((name) => BROWSER_LOGOS[name]);
  const stores: InstallStore[] = showFirefox ? ["chrome", "edge", "firefox"] : ["chrome", "edge"];
  const links = Object.fromEntries(
    stores.map((store) => [store, { href: hrefs[store], label: ariaLabels[store], event: STORE_ANALYTICS_EVENTS[store] }]),
  );
  return (
    <>
      <SettingsButton
        as="a"
        id={id}
        variant="primary"
        className="hero-actions-button"
        href={hrefs.chrome}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={ariaLabels.chrome}
        data-analytics-event={STORE_ANALYTICS_EVENTS.chrome}
        data-analytics-category="conversion"
        data-analytics-label={analyticsLabel}
        data-install-links={JSON.stringify(links)}
      >
        {stores.map((store) => (
          <i
            className={`${STORE_ICON_CLASSES[store]} hero-install-store-icon`}
            data-store={store}
            aria-hidden="true"
            key={store}
          />
        ))}
        {label}
        {HERO_BUTTERFLY_MARK}
      </SettingsButton>
      <template data-install-tip={id}>
        <div className="lumno-tooltip-content" role="tooltip">
          <div className="hero-browser-tooltip-content">
            <ul className="hero-browser-tooltip-logos" aria-label={browserNames.join(", ")}>
              {browsersWithLogo.map((name) => (
                <li className="hero-browser-tooltip-logo" data-browser-logo={name} key={name}>
                  <img src={BROWSER_LOGOS[name]} alt={name} width="20" height="20" />
                </li>
              ))}
            </ul>
            <p className="hero-browser-tooltip-label">{browsersLabel}</p>
          </div>
          <span className="lumno-tooltip__arrow" />
        </div>
      </template>
    </>
  );
}
