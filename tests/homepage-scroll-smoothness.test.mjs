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
  assert.ok(selectors.length >= 15);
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

test("pictures behind the cards drift by scroll position alone, and only near the screen", () => {
  const drift = read("src/scripts/picture-drift.ts");
  assert.match(drift, /prefers-reduced-motion: reduce/);
  assert.match(drift, /new IntersectionObserver/);
  assert.match(drift, /Math\.round\(drift \* dpr\) \/ dpr/);
  assert.match(read("src/pages/index.astro"), /import "\.\.\/scripts\/picture-drift";/);
  for (const file of ["Painting.astro", "AiIntentDemo.tsx", "sections/FinalCta.astro"]) {
    assert.match(read(`src/components/home/${file}`), /data-picture-drift/, file);
  }
});

test("the card deck follows the scroll and leaves the row to low windows and reduced motion", () => {
  const deck = read("src/scripts/card-deck.ts");
  assert.match(deck, /max-width: 700px\) and \(min-height: 620px\) and \(prefers-reduced-motion: no-preference/);
  // The scroll is the visitor's: never held or redirected.
  assert.doesNotMatch(deck, /preventDefault|"wheel"|"touchmove"|setInterval/);
  // A card let go of finishes by itself, and what is left of the swipe moves no card: none starts off and comes back.
  assert.match(deck, /clamp\(progress \+ shift, low, high\)/);
  assert.match(deck, /setReach\(to, to\)/);
  // iOS tells of old places for a while, so the scroll is put on a place, never moved by a distance.
  assert.match(deck, /window\.scrollTo\(\{ top: window\.scrollY \+ off, behavior \}\)/);
  assert.doesNotMatch(deck.slice(0, deck.indexOf("The keyboard reaches a card")), /scrollBy/);
  // A page that can snap brakes every swipe on an iPhone: on touch screens the stops are on only at rest on a card with another to come.
  assert.match(deck, /setStops\(fits\.matches && mouse\.matches\)/);
  assert.match(deck, /setStops\(within && card < last && /);
  assert.match(deck, /new Timeline\(\{ subject: deck/);
  assert.match(deck, /if \(!moves\.length\) write\(card, "transform"/);
  assert.doesNotMatch(deck, /write\(card, "(translate|rotate|scale)"/);
  // Those animations never finish, so an entrance waits for its own alone.
  assert.match(read("src/scripts/home-reveal.ts"), /animation instanceof CSSAnimation && animation\.animationName\.startsWith\("home-reveal"\)/);
  // One swipe, one card: the browser's own snapping rests the scroll where a card lies whole on top.
  const section = read("src/components/home/sections/CommandBarSection.astro");
  assert.match(section, /scroll-snap-type: y proximity;/);
  assert.match(section, /scroll-snap-stop: always;/);
  // Safari snaps from no further than 0.3 of the window: from halfway between two stops it has to reach one.
  const step = Number(section.match(/--deck-step: (\d+)px;/)[1]);
  assert.ok(step / 2 < 620 * 0.3, `${step}px leaves cards halfway in low windows`);
  // The page snaps on phones, so cards in a column there must not be stops of it.
  const column = read("src/components/home/sections/OpenSourceSection.astro").split("@media (max-width: 700px)")[1];
  assert.match(column, /scroll-snap-align: none;/);
  // Without the script the cards still slide in one row.
  assert.match(read("src/components/home/UtilityCells.astro"), /@media \(max-width: 700px\) \{\s*\.utilities__grid \{\s*display: flex;/);
  // One scroll-dealt set of cards on the page.
  const sections = ["CommandBarSection", "PageToolsSection", "OpenSourceSection", "ArcSection", "FaqSection"];
  assert.equal(sections.filter((name) => read(`src/components/home/sections/${name}.astro`).includes("data-card-deck")).length, 1);
});

test("both rows of cards are moved by the same arrows", () => {
  for (const file of ["newtab/NewTabCarousel.astro", "UtilityCells.astro"]) {
    const row = read(`src/components/home/${file}`);
    assert.match(row, /import \{ setupCardRow \}/, file);
    assert.equal(row.match(/class="home-arrow"/g)?.length, 2, file);
  }
  assert.match(read("src/components/home/sections/PageToolsSection.astro"), /arrows=\{arrows\}/);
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
  for (const file of ["UtilityArt.astro", "new-tab-mock.css", "open-source-art.css", "newtab/NewTabFeatureCard.astro", "sections/CommandBarSection.astro"]) {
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
