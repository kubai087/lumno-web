import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the help center and the release notes stand on white, the homepage on paper", () => {
  assert.match(read("src/styles/theme.css"), /:root\[data-ground="white"\]:not\(\.dark\) \{\s*--bg: #ffffff;/);
  assert.match(read("src/pages/release/index.astro"), /<html lang=\{uiLocale\} data-ground="white">/);
  assert.match(read("src/components/guides/GuideArticle.astro"), /<SitePage\s+ground="white"/);
  assert.match(read("src/layouts/SitePage.astro"), /<html lang=\{locale\} data-ground=\{ground\}>/);
  assert.match(read("src/pages/index.astro"), /<html lang=\{uiLocale\}>/);
});

test("pages on different grounds change over, with or without view transitions", () => {
  for (const page of ["src/pages/index.astro", "src/pages/release/index.astro", "src/layouts/SitePage.astro"]) {
    assert.match(read(page), /<ThemeInit \/>\s*<GroundChange \/>/);
  }
  const change = read("src/components/site/GroundChange.astro");
  assert.match(change, /if \(!from \|\| from === ground\) return;/);
  assert.match(change, /transition\.types\.add\("ground"\)/);
  const header = read("src/components/site/SiteHeader.astro");
  assert.match(header, /active-view-transition-type\(ground\)::view-transition-new\(root\) \{\s*animation: page-over/);
  assert.match(header, /prefers-reduced-motion: no-preference\) \{\s*:root\[data-ground-from\]/);
});
