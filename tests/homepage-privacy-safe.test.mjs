import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { AT_REST, COLUMNS, ROWS, WHEEL_STEP, createSafe } from "../src/lib/dither-safe.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

function inkOf(state) {
  const cells = new Set();
  createSafe().plot(state).forEach((inked, index) => {
    if (inked) cells.add(`${index % COLUMNS},${Math.floor(index / COLUMNS)}`);
  });
  return cells;
}

test("the safe fills its drawing, and its box is sized to whole cells", () => {
  const cells = [...inkOf(AT_REST)].map((cell) => cell.split(",").map(Number));
  const [columns, rows] = [0, 1].map((axis) => cells.map((cell) => cell[axis]));
  assert.deepEqual([Math.min(...columns), Math.max(...columns)], [0, COLUMNS - 1]);
  assert.deepEqual([Math.min(...rows), Math.max(...rows)], [0, ROWS - 1]);
  const styles = read("src/components/home/PrivacySafe.astro");
  assert.ok(styles.includes(`width: calc(${COLUMNS} * var(--cell));`));
  assert.ok(styles.includes(`height: calc(${ROWS} * var(--cell));`));
});

test("the safe at rest is a picture of its own, not part of every page", () => {
  const component = read("src/components/home/PrivacySafe.astro");
  assert.match(component, /mask: url\("\/assets\/privacy-safe\.svg"\)/);
  assert.doesNotMatch(component, /<svg|<path/);
  assert.match(read("src/pages/assets/privacy-safe.svg.ts"), /createSafe\(\)\.plot\(AT_REST\)/);
});

test("a wheel turned by whole steps looks as it does at rest", () => {
  const rest = inkOf(AT_REST);
  const between = inkOf({ ...AT_REST, turn: WHEEL_STEP / 2 });
  assert.notDeepEqual(between, rest);
  const turned = inkOf({ ...AT_REST, turn: WHEEL_STEP * 4 });
  const moved = [...rest].filter((cell) => !turned.has(cell)).length;
  assert.ok(moved < 4, `${moved} cells differ`);
});

test("the light thins the safe's grain without wiping it out", () => {
  const plain = inkOf(AT_REST);
  const lit = inkOf({ turn: 0, light: { x: COLUMNS / 2, y: ROWS / 2, strength: 1 } });
  assert.ok(lit.size < plain.size && lit.size > plain.size / 2);
});

test("a new filter picture comes in over the last one, which stays whole", () => {
  const section = read("src/components/home/sections/NewTabSection.astro");
  assert.match(section, /\.nt-slide\[data-under="true"\] \{\s*opacity: 1;/);
  assert.doesNotMatch(section.match(/\n  \.nt-slide \{[^}]*\}/)[0], /transition/);
});

test("section titles have their button, and the first two open their part of the overview", () => {
  const overview = read("src/pages/index.astro") + read("src/components/home/sections/CommandBarSection.astro");
  for (const part of ["command-bar", "new-tab"]) assert.ok(overview.includes(`"what-is-lumno")}#${part}`), part);
  assert.match(read("src/components/home/SectionMore.astro"), /variant = "primary"[\s\S]*?variant=\{variant\}[\s\S]*?aria-labelledby/);
  assert.match(read("src/components/home/ChromeReviewMarquee.astro"), /<SectionMore\s+titleId="reviews-title"\s+variant="secondary"/);
  assert.match(read("src/components/home/sections/ArcSection.astro"), /<SectionMore\s+titleId="arc-title"\s+variant="secondary"/);
  const faq = read("src/components/home/sections/FaqSection.astro");
  assert.match(faq, /<CommunityTrigger[\s\S]*?variant="primary"[\s\S]*?<SettingsButton\s+as="a"\s+variant="secondary"/);
});
