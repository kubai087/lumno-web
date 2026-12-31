/*
 * Draws the site's icons from Kubai Icons (kubai-icons on npm, line style):
 *
 *     node scripts/generate-kubai-icons.mjs
 *
 * - src/styles/kubai-icons.css: one mask per `ri-*` class used in src/, painted
 *   in currentColor over the glyph's 1em box, so markup, sizes and colours stay
 *   as they were. The extension does the same thing (its
 *   scripts/build/generate-kubai-line-icons.js), so the class names, the icon
 *   each one maps to and the optical scales match it.
 * - src/components/ui/kubai-icons.generated.ts: the few icons React draws as SVG
 *   elements (KubaiIcon.tsx).
 *
 * Kubai Icons has no brand marks (GitHub, X, WeChat, browsers): those classes
 * stay in the Remix Icon subset, listed in REMIX_BRANDS. Rerun after using a new
 * icon; tests/font-assets.test.mjs fails until you do.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { lineStill } from "kubai-icons";

const ROOT = path.resolve(import.meta.dirname, "..");
export const CSS_PATH = "src/styles/kubai-icons.css";
export const SVG_PATH = "src/components/ui/kubai-icons.generated.ts";

// The stroke every icon shows on the 24-unit grid once scaled.
const STROKE = 2;

// Class → [icon, optical scale, variant, stroke]. The scale shrinks an icon so its ink
// covers about as much of the box as the glyph it replaced; its stroke grows by
// the same factor. Solid icons mark a state or a filled glyph. A finer stroke is
// for an icon set large, over a title.
export const KUBAI_ICONS = {
  "ri-add-line": ["plus", 0.8],
  "ri-arrow-down-s-line": ["chevron-down", 0.71],
  "ri-arrow-left-right-line": ["arrow-left-right", 0.88],
  "ri-arrow-left-s-line": ["chevron-left", 0.72],
  "ri-arrow-right-line": ["arrow-right", 0.81],
  "ri-arrow-right-s-line": ["chevron-right", 0.72],
  "ri-arrow-up-s-line": ["chevron-up", 0.71],
  "ri-article-line": ["newspaper", 0.92],
  "ri-book-open-line": ["book-open", 0.92],
  "ri-bookmark-3-line": ["bookmark", 0.95],
  "ri-bookmark-line": ["bookmark", 0.95],
  "ri-brush-2-line": ["brush", 0.91],
  "ri-chat-smile-2-line": ["message-circle", 0.92],
  "ri-check-line": ["check", 0.85],
  "ri-clapperboard-line": ["clapperboard", 1, "outline", 1.5],
  "ri-close-line": ["x", 0.72],
  "ri-computer-line": ["monitor", 0.92],
  "ri-contract-left-right-line": ["fold-horizontal", 0.92],
  "ri-corner-down-left-line": ["corner-down-left", 0.88],
  "ri-delete-bin-6-line": ["trash", 0.92],
  "ri-download-fill": ["download", 0.96],
  "ri-expand-left-right-line": ["unfold-horizontal", 0.92],
  "ri-external-link-line": ["external-link", 0.91],
  "ri-eye-line": ["eye", 1, "outline", 1.5],
  "ri-flask-line": ["test-tube", 0.91],
  "ri-fullscreen-line": ["fullscreen", 0.92],
  "ri-global-line": ["globe", 0.92],
  "ri-history-fill": ["history", 1],
  "ri-history-line": ["history", 1],
  "ri-layout-4-line": ["layout-dashboard", 0.92],
  "ri-layout-grid-line": ["layout-grid", 0.92],
  "ri-lightbulb-line": ["lightbulb", 0.95],
  "ri-link": ["link", 0.9],
  "ri-list-check": ["list-checks", 0.92],
  "ri-lock-line": ["lock", 0.92],
  "ri-menu-line": ["menu", 0.92],
  "ri-more-line": ["more-horizontal", 0.77],
  "ri-moon-clear-line": ["moon", 0.92],
  "ri-moon-line": ["moon", 0.92],
  "ri-palette-line": ["palette", 0.92],
  "ri-picture-in-picture-2-line": ["picture-in-picture", 1, "outline", 1.5],
  "ri-puzzle-fill": ["puzzle", 0.95, "fill"],
  "ri-question-line": ["circle-help", 0.92],
  "ri-scissors-cut-line": ["scissors", 1],
  "ri-scissors-line": ["scissors", 1, "outline", 1.5],
  "ri-search-ai-line": ["search-ai", 1],
  "ri-search-line": ["search", 1],
  "ri-settings-3-line": ["settings-hexagon", 0.91],
  "ri-settings-line": ["settings-hexagon", 1],
  "ri-sparkling-2-fill": ["sparkles", 1, "fill"],
  "ri-stack-line": ["layers", 1],
  "ri-star-fill": ["star", 0.95, "fill"],
  "ri-star-line": ["star", 1],
  "ri-sun-line": ["sun", 1],
  "ri-translate": ["languages", 0.95],
  "ri-window-2-line": ["app-window", 0.92],
  "ri-window-line": ["app-window", 0.92],
};

export const REMIX_BRANDS = [
  "ri-chrome-fill",
  "ri-edge-new-fill",
  "ri-firefox-fill",
  "ri-github-fill",
  "ri-github-line",
  "ri-twitter-x-line",
  "ri-wechat-line",
];

// Icons React draws as SVG elements.
const SVG_ICONS = ["x"];

const round = (value) => Math.round(value * 1000) / 1000;

// Masks holding nothing but a white square hide nothing; drop them.
export function dropEmptyMasks(svg) {
  const empty = /<mask id="([^"]+)"[^>]*><rect [^>]*fill="#fff"\/><\/mask>/g;
  for (const [whole, id] of [...svg.matchAll(empty)]) {
    svg = svg.replace(whole, "").replace(new RegExp(`<g mask="url\\(#${id}\\)">(.*?)</g>`), "$1");
  }
  return svg.replace("<defs></defs>", "");
}

export async function drawKubaiIcon(name, { scale = 1, variant = "outline", stroke = STROKE, color = "currentColor" } = {}) {
  const { default: icon } = await import(`kubai-icons/line/icons/${name}`);
  const inset = round(12 - 12 / scale);
  const box = round(24 / scale);
  return dropEmptyMasks(lineStill(icon.line, { s: round(stroke / scale), variant, color, id: `k-${name}` }))
    .replace('viewBox="0 0 24 24"', `viewBox="${inset} ${inset} ${box} ${box}"`);
}

function toDataUrl(svg) {
  const encoded = svg.replace(/"/g, "'").replace(/\s+/g, " ").replace(/[%#()<>?[\\\]^`{|}]/g, encodeURIComponent);
  return `url("data:image/svg+xml,${encoded}")`;
}

const version = () =>
  JSON.parse(fs.readFileSync(path.join(ROOT, "node_modules/kubai-icons/package.json"), "utf8")).version;

export async function renderCss() {
  const classes = Object.keys(KUBAI_ICONS);
  const rules = await Promise.all(classes.map(async (className) => {
    const [name, scale, variant, stroke] = KUBAI_ICONS[className];
    const svg = (await drawKubaiIcon(name, { scale, variant, stroke, color: "#000" })).replace(' width="24" height="24"', "");
    return `.${className} { --kubai-icon: ${toDataUrl(svg)}; }`;
  }));
  return `/* Generated by scripts/generate-kubai-icons.mjs from kubai-icons ${version()} (MIT, https://icons.kubai.design/). */
:is(${classes.map((name) => `.${name}`).join(", ")})::before {
  content: "";
  display: inline-block;
  width: 1em;
  height: 1em;
  vertical-align: -0.125em;
  background-color: currentColor;
  -webkit-mask: var(--kubai-icon) center / contain no-repeat;
  mask: var(--kubai-icon) center / contain no-repeat;
}
${rules.join("\n")}
`;
}

export async function renderSvgModule() {
  const entries = await Promise.all(SVG_ICONS.map(async (name) => {
    const svg = await drawKubaiIcon(name);
    return `  "${name}": ${JSON.stringify(svg.replace(/^<svg[^>]*>|<\/svg>$/g, ""))},`;
  }));
  return `// Generated by scripts/generate-kubai-icons.mjs from kubai-icons ${version()} (MIT). Do not edit.
export const KUBAI_ICON_PATHS = {
${entries.join("\n")}
} as const;
`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  for (const [file, content] of [[CSS_PATH, await renderCss()], [SVG_PATH, await renderSvgModule()]]) {
    fs.writeFileSync(path.join(ROOT, file), content);
    console.log(`${file}: ${content.length.toLocaleString()} bytes`);
  }
}
