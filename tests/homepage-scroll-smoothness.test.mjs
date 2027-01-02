import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

function keyframes(source, name) {
  const start = source.indexOf(`@keyframes ${name}`);
  assert.notEqual(start, -1, `${name} is missing`);
  return source.slice(start, source.indexOf("\n  }\n", start));
}

test("entrances met while scrolling don't animate a blur", () => {
  const header = read("src/components/site/SiteHeader.astro");
  for (const name of ["top-nav-surface-enter", "top-nav-surface-exit"]) assert.doesNotMatch(keyframes(header, name), /filter/);
  assert.doesNotMatch(keyframes(read("src/components/home/sections/CommandBarSection.astro"), "ov-row-in"), /filter/);
  assert.doesNotMatch(read("src/styles/home.css"), /@keyframes home-reveal-text\s*\{[^@]*?filter:/);
  assert.doesNotMatch(read("src/components/ui/hero-parallax.tsx"), /filter: "blur/);
});

test("the folder icon and footer icon draw their shading without SVG filters", () => {
  const folder = read("src/components/home/newtab/folder-icon.ts");
  assert.doesNotMatch(folder, /<filter|filter="url/);
  for (const name of ["shadow-closed", "shadow-open", "highlight-closed", "highlight-open"]) {
    assert.match(folder, new RegExp(`folder-shade/${name}\\.webp\\?url`));
    assert.ok(fs.existsSync(path.join(root, `src/components/home/newtab/folder-shade/${name}.webp`)));
  }
  assert.doesNotMatch(read("src/components/home/sections/SiteFooter.astro"), /logo\.svg\?raw/);
});

test("shadows met while scrolling don't animate their softness", () => {
  const header = read("src/components/site/SiteHeader.astro");
  const nav = header.slice(header.indexOf("  .top-nav {"), header.indexOf("body.has-nav-install .top-nav {"));
  assert.match(nav, /transition:/);
  assert.doesNotMatch(nav, /box-shadow \d+ms/);
});

test("the effect warm-up finds the elements it copies", () => {
  const warmup = read("src/scripts/effect-warmup.ts");
  const markup = [
    "src/pages/index.astro",
    "src/components/ui/hero-parallax.tsx",
    ...["src/components/home", "src/components/site", "src/components/extension-settings"].flatMap((folder) =>
      fs.readdirSync(path.join(root, folder), { recursive: true })
        .filter((file) => /\.(astro|tsx)$/.test(file))
        .map((file) => path.join(folder, file))),
  ].map(read).join("\n");
  const selectors = [...warmup.matchAll(/"((?:\.[\w-]+(?:\[[\w-]+\])* ?)+(?:img)?)"/g)].map((match) => match[1]);
  assert.ok(selectors.length >= 14);
  for (const selector of selectors) {
    for (const [, name] of selector.matchAll(/\.([\w-]+)/g)) {
      assert.match(markup, new RegExp(`(?<![\\w-])${name}(?![\\w-])`), `${selector} matches nothing on the homepage`);
    }
  }
  assert.match(warmup, /data-home-intro-js/);
  assert.match(warmup, /lumno:home-intro-complete/);
  assert.match(read("src/styles/home.css"), /\.effect-warmup\s*\{[^}]*pointer-events:\s*none;/);
});

test("the wallpaper wall moves without restyling or repainting its cards", () => {
  const wall = read("src/components/ui/hero-parallax.tsx");
  assert.doesNotMatch(wall, /style\.setProperty\(/);
  assert.match(wall, /hero-parallax__row [^"]*will-change-transform/);
});

test("the new tab illustrations blur nothing behind them", () => {
  const folder = "src/components/home/newtab";
  for (const file of fs.readdirSync(path.join(root, folder), { recursive: true }).filter((name) => /\.(astro|css)$/.test(name))) {
    assert.doesNotMatch(read(path.join(folder, file)), /backdrop-filter:/, file);
  }
});

test("card paintings are decoded and dithered in a worker", () => {
  const painting = read("src/components/home/Painting.astro");
  assert.match(painting, /new Worker\(new URL\("\.\.\/\.\.\/scripts\/painting-worker\.ts", import\.meta\.url\)/);
  assert.match(painting, /addEventListener\("error"/);
  assert.match(read("src/scripts/painting-worker.ts"), /imageSmoothingQuality = "medium"/);
});

test("an entrance restyles the elements that move, not everything inside them", () => {
  const styles = read("src/styles/home.css");
  assert.match(styles, /@property --reveal-delay\s*\{[^}]*inherits: false;/);
  assert.doesNotMatch(styles, /\[data-reveal="row"\]\[data-revealed="in"\] > (\*|:)/);
});

test("the browser moves the parallax with the scroll, off the main thread in Safari", () => {
  const motion = read("src/scripts/scroll-motion.ts");
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /new ScrollTimeline\(\{ source: document\.documentElement, axis: "block" \}\)/);
  assert.match(motion, /new IntersectionObserver/);
  // A stepped animation falls back to the main thread; whole device pixels are only for the picture at rest.
  assert.doesNotMatch(motion, /easing: [^\n]*steps\(/);
  assert.match(motion, /Math\.round\(y \* dpr\) \/ dpr - y/);
  for (const file of ["scripts/picture-drift.ts", "scripts/hero-drift.ts", "components/ui/hero-parallax.tsx", "components/home/sections/FinalCta.astro"]) {
    const source = read(`src/${file}`);
    assert.match(source, /moveWithScroll\(/, file);
    assert.doesNotMatch(source, /addEventListener\("scroll"/, file);
  }
  assert.match(read("src/pages/index.astro"), /import "\.\.\/scripts\/picture-drift";/);
  for (const file of ["Painting.astro", "sections/FinalCta.astro"]) {
    assert.match(read(`src/components/home/${file}`), /data-picture-drift/, file);
  }
});

test("no wheel listener covers the page: Safari would scroll it on the main thread", () => {
  const page = read("src/pages/index.astro");
  assert.match(page, /type === "wheel" && this\.localName === "astro-island"/);
  // Skipping the intro before the demo arrives listens on its artwork, and only until the demo takes over.
  assert.equal(page.match(/addEventListener\("wheel"/g).length, 1);
  assert.match(page, /artwork\.addEventListener\("wheel", skipHomeIntroEarly, \{ passive: false \}\)/);
  assert.match(page, /const skipEvents = \["click", "touchstart", "touchmove", "keydown"\];/);
  assert.match(page, /artwork\.removeEventListener\("wheel", skipHomeIntroEarly\)/);
  assert.match(page, /attributeFilter: \["data-intro-ready"\]/);
  const header = read("src/components/site/SiteHeader.astro");
  assert.equal(header.match(/"wheel"/g).length, 1);
  assert.match(header, /const returnToTop = \(\) => \{[\s\S]*?"wheel"[\s\S]*?once: true/);
});

test("the page's scroll never holds, moves or snaps a row of cards", () => {
  // On an iPhone each of these changes how every swipe feels.
  const row = read("src/scripts/card-row.ts");
  assert.doesNotMatch(row, /preventDefault|window\.scroll(To|By)|scrollIntoView|window\.addEventListener\("scroll"/);
  const sources = ["src/components/home", "src/scripts", "src/styles"].flatMap((folder) =>
    fs.readdirSync(path.join(root, folder), { recursive: true })
      .filter((file) => /\.(astro|css|ts|tsx)$/.test(file))
      .map((file) => read(path.join(folder, file)))).join("\n");
  assert.doesNotMatch(sources, /scroll-snap-type: (y|block|both)/);
  assert.doesNotMatch(sources, /data-card-deck|data-card-pin/);
});

test("both rows of cards are moved by the same arrows", () => {
  for (const file of ["newtab/NewTabCarousel.astro", "UtilityCells.astro"]) {
    const row = read(`src/components/home/${file}`);
    assert.match(row, /import \{[^}]*\bsetupCardRow \}/, file);
    assert.equal(row.match(/class="home-arrow"/g)?.length, 2, file);
  }
  // On phones the tab features slide; the page tools stand one below another.
  assert.match(read("src/components/home/sections/CommandBarSection.astro"), /<UtilityCells [^>]*arrows=\{arrows\} \/>/);
  assert.doesNotMatch(read("src/components/home/sections/PageToolsSection.astro"), /arrows/);
});

test("each tab feature is drawn in an outline of its own", () => {
  const art = read("src/components/home/UtilityArt.astro");
  for (const scene of ["ua-sw", "browser-window ua-window", "ua-bar ua-list", "ua-split"]) {
    assert.equal(art.match(new RegExp(`<div class="${scene}">`, "g"))?.length, 1, scene);
  }
  // Five tabs, as the card's text says.
  assert.equal(art.match(/const SWITCHER_TABS = \[([\s\S]*?)\] as const/)[1].match(/icon:/g).length, 5);
});

test("every drawn browser window is made of the same parts", () => {
  for (const file of ["UtilityArt.astro", "AiIntentDemo.tsx"]) {
    const drawing = read(`src/components/home/${file}`);
    assert.match(drawing, /import "\.\/browser-window\.css";/);
    for (const part of ["browser-window ", "browser-window__tabs", "browser-window__lights", "browser-window__tab "]) {
      assert.ok(drawing.includes(part), `${file}: ${part}`);
    }
  }
});

test("the page tools share their lines across four columns", () => {
  const tools = read("src/components/home/PageToolColumns.astro");
  const section = read("src/components/home/sections/PageToolsSection.astro");
  assert.ok(section.indexOf("<PageToolColumns ") > 0);
  assert.ok(section.indexOf("<PageToolColumns ") < section.indexOf('<article id="ai-intent"'));
  assert.match(tools, /grid-template-rows: subgrid;/);
  // Chinese breaks after the one comma of each text.
  const content = read("src/lib/home-content.ts");
  for (const id of ["clip", "linkPreview", "autoPip", "progress"]) {
    const texts = [...content.matchAll(new RegExp(`\\n      ${id}: \\{\\s*title: "[^"]+",\\s*description: "([^"]+)"`, "g"))].map((match) => match[1]);
    assert.equal(texts.length, 10, id);
    for (const text of texts.slice(0, 2)) assert.equal(text.split("，").length, 2, text);
  }
});

test("the slogan interlocks the same way in the hero and on the closing panel", () => {
  assert.match(read("src/styles/home.css"), /--slogan-step: 0\.14;/);
  assert.match(read("src/pages/index.astro"), /margin-left: calc\(\(var\(--slogan-step\) - 0\.04\) \* 1em\)/);
  assert.match(read("src/components/home/sections/FinalCta.astro"), /margin-left: calc\(\(var\(--slogan-step\) - 0\.06\) \* 1em\)/);
});

test("phones fold part of the FAQ again when a wide window narrows", () => {
  const faq = read("src/components/home/sections/FaqSection.astro");
  assert.match(faq, /items\.length \* 0\.3/);
  assert.match(faq, /phone\.addEventListener\("change", fold\)/);
});

test("phones draw every illustration at one scale", () => {
  assert.match(read("src/styles/home.css"), /@media \(max-width: 760px\)[\s\S]*?\.home-art \{\s*--art-scale: var\(--home-ui-scale\);/);
  for (const file of ["UtilityArt.astro", "new-tab-mock.css", "newtab/NewTabFeatureCard.astro", "sections/CommandBarSection.astro"]) {
    const source = read(`src/components/home/${file}`);
    const phones = source.slice(source.search(/@media \(max-width: (?:620|700|760)px\)/) >>> 0);
    assert.doesNotMatch(phones, /--art-(?:min|scale):/, file);
  }
  assert.match(read("src/components/home/ai-intent-demo.css"), /zoom: var\(--home-ui-scale\);/);
});

test("keyboard focus is a fill set in one place, never an outline", () => {
  assert.match(read("src/styles/globals.css"), /:focus-visible \{\s*outline: none;/);
  for (const file of ["src/styles/site.css", "src/styles/home.css", "src/styles/guides.css", "src/components/extension-settings/settings-kit.css", "src/components/home/ReleasePopover.astro", "src/pages/index.astro", "src/pages/release/index.astro"]) {
    assert.doesNotMatch(read(file), /focus-visible[^{}]*\{[^}]*outline: \d/, file);
  }
});

test("tabs over a changing text share one sliding line", () => {
  assert.match(read("src/styles/home.css"), /\.home-tab-line\[data-measured\]::after \{[^}]*transform: translateX\(var\(--tab-x\)\) scaleX\(var\(--tab-w\)\);/);
  for (const file of ["CommandBarSection", "NewTabSection"]) {
    const source = read(`src/components/home/sections/${file}.astro`);
    assert.match(source, /home-tab-line/, file);
    assert.match(source, /import \{ placeTabLine \} from "\.\.\/\.\.\/\.\.\/scripts\/tab-line";/, file);
  }
});

test("spacing steps down with the level", () => {
  const styles = read("src/styles/home.css");
  const px = (name) => {
    const value = styles.match(new RegExp(`\\n  --home-${name}: ([^;]+);`))[1];
    const step = value.match(/^var\(--home-(space-\d+)\)$/);
    // A fluid step counts at its widest.
    return step ? px(step[1]) : Number(value.match(/([\d.]+)px\)?$/)[1]);
  };
  const falls = (...names) => names.reduce((above, name) => {
    assert.ok(px(name) < above, name);
    return px(name);
  }, Infinity);
  falls("section-space", "head-gap", "part-head-gap", "grid-gap");
  falls("lead-gap", "part-lead-gap", "title-gap");
  falls("actions-gap", "part-actions-gap", "card-actions-gap");
  assert.match(styles, /--home-part-space: var\(--home-section-space\);/);
  // Every part inside a section starts after the same distance.
  for (const file of ["CommandBarSection", "NewTabSection", "PageToolsSection"]) {
    assert.match(read(`src/components/home/sections/${file}.astro`), /margin-top: (calc\()?var\(--home-part-space\)/, file);
  }
});

test("cards carry no gradient and a row of dots opens each section", () => {
  const styles = read("src/styles/home.css");
  assert.match(styles, /\.home-section:not\(\.final-cta\),\s*\.home-rule,\s*\.hero-parallax__header::after \{\s*background: linear-gradient\(90deg, var\(--home-dots\) 1px/);
  assert.doesNotMatch(styles.match(/\.home-card \{[^}]*\}/)[0], /gradient/);
});
