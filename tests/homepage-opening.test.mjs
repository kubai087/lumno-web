import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const read = (file) => fs.readFileSync(path.join(import.meta.dirname, "..", file), "utf8");
const page = read("src/pages/index.astro");

test("sections below the screen sit out the opening, except where their heights are needed at once", () => {
  assert.match(page, /startsAtTop = !isSearchCrawler && !location\.hash && openedAs === "navigate"/);
  assert.match(page, /getItem\("lumno-language-scroll"\)\) startsAtTop = false/);
  assert.match(page, /html\[data-home-opening\] main > section:not\(\.hero-section\):not\(\[data-laid-out\]\) \{\s*content-visibility: auto;/);
  assert.match(read("src/scripts/home-opening.ts"), /closest\('a\[href\*="#"\]'\)\) root\.removeAttribute\("data-home-opening"\)/);
});

test("states on <html> and <body> name the elements they change", () => {
  // With a `*` at the end of such a rule, each change of the state restyles the whole page.
  const styles = [page, read("src/styles/home.css"), read("src/components/home/hero-safari-demo.css")].join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [selector] of styles.matchAll(/(?:html|body)\[data-home-[^{};]*\{/g)) {
    if (/:not\(\[data-intro-ready\]\) \.hero-safari-screen \*/.test(selector)) continue;
    assert.doesNotMatch(selector, /[\s>]\*\s*[,{]|> :not\(/, selector);
  }
});

test("the hero's painting is decoded off the main thread and let go once it is drawn", () => {
  const dither = read("src/components/home/DitherShader.tsx");
  assert.match(dither, /createImageBitmap\(await response\.blob\(\)\)/);
  assert.match(dither, /ditherReady = "true";\s*dropPicture\(\);/);
});

test("the hero's opening leaves room for the scene switcher under the painting", () => {
  const [, bottom] = page.match(/@keyframes home-hero-open \{[\s\S]*?clip-path: inset\(-40px -40px -(\d+)px /);
  const [, room] = page.match(/\.hero-demo-slot \{[^}]*?margin-bottom: (\d+)px;/);
  assert.ok(Number(bottom) >= Number(room) + 40, "the switcher and its shadow");
});
