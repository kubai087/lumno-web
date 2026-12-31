import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("every page stands on white", () => {
  assert.match(read("src/styles/theme.css"), /:root \{\s*--bg: #ffffff;\s*--bg-rgb: 255, 255, 255;/);
  assert.match(read("src/components/ThemeInit.astro"), /name="theme-color" content="#ffffff"/);
  for (const page of ["src/pages/index.astro", "src/pages/release/index.astro", "src/layouts/SitePage.astro"]) {
    assert.doesNotMatch(read(page), /data-ground/);
  }
});

test("cards stand out from it by a fill, or by an edge where they hold only words and marks", () => {
  const styles = read("src/styles/home.css");
  assert.match(styles, /\.home-card \{[^}]*background: var\(--home-fill\);/);
  assert.match(styles, /\.home-card--framed \{\s*background: var\(--home-paper\);/);
  assert.match(styles, /html:not\(\.dark\) \.home-card:not\(\.home-card--framed\)::after \{\s*content: none;/);
  assert.match(read("src/components/home/ChromeReviewMarquee.astro"), /home-card home-card--framed/);
  assert.match(read("src/components/home/sections/ArcSection.astro"), /home-card home-card--framed/);
});
