import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { DAY_TONE, NIGHT_TONE, buildDitherTable, buildNightTable, ditherPixels, turnPixels } from "../src/lib/ordered-dither.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const picture = (width, height, value) => ({ width, height, data: new Uint8ClampedArray(width * height * 4).fill(value) });
const shownIn = ({ width, data }, row) => data.slice(row * width * 4, (row + 1) * width * 4).filter((_, index) => index % 4 === 3).reduce((sum, alpha) => sum + alpha, 0);

test("the other painting comes up completely, from the sky down or from the meadow up", () => {
  for (const upward of [false, true]) {
    const turn = { frame: picture(8, 40, 200), from: 0, to: 40, upward };

    turnPixels(turn, 0);
    assert.equal(shownIn(turn.frame, 0) + shownIn(turn.frame, 39), 0);

    turnPixels(turn, 0.5);
    const [top, bottom] = [shownIn(turn.frame, 0), shownIn(turn.frame, 39)];
    assert.ok(upward ? bottom > top : top > bottom);

    turnPixels(turn, 1);
    assert.ok(turn.frame.data.every((value, index) => value === (index % 4 === 3 ? 255 : 200)));
  }
});

test("every way of changing the theme goes through one path and reaches the other open tabs", () => {
  const init = read("src/components/ThemeInit.astro");
  assert.match(init, /system\.addEventListener\("change", change\)/);
  assert.match(init, /addEventListener\("storage"/);
  assert.match(init, /event\.persisted/);
  // Colours change at once: a picture of the old page over the new one doubles what moves.
  assert.doesNotMatch(init, /startViewTransition/);
  assert.match(init, /dataset\.themeSwitching/);
  assert.match(read("src/scripts/theme-menu.ts"), /addEventListener\(THEME_EVENT, mark\)/);
});

test("a night sky dithers in shades of its own colour", () => {
  const sky = [24, 48, 84];
  const frame = picture(16, 16, 255);
  for (let index = 0; index < frame.data.length; index += 4) frame.data.set(sky, index);
  const context = { drawImage() {}, getImageData: () => frame };
  ditherPixels(context, null, 16, 16, 16, 16, buildNightTable(NIGHT_TONE));

  const shades = new Set();
  let light = 0;
  for (let index = 0; index < frame.data.length; index += 4) {
    const [red, green, blue] = frame.data.slice(index, index + 3);
    shades.add(`${red},${green},${blue}`);
    light += green;
    assert.ok(Math.abs(red / blue - sky[0] / sky[2]) < 0.03 && Math.abs(green / blue - sky[1] / sky[2]) < 0.03);
  }
  assert.equal(shades.size, 2);
  assert.ok(Math.abs(light / 256 - sky[1]) < 5);
});

test("a day painting on a card keeps its colours in a coarse grain", () => {
  const sky = [222, 218, 206];
  const frame = picture(16, 16, 255);
  for (let index = 0; index < frame.data.length; index += 4) frame.data.set(sky, index);
  const context = { drawImage() {}, getImageData: () => frame };
  ditherPixels(context, null, 16, 16, 16, 16, buildDitherTable(DAY_TONE));

  const shades = new Set();
  for (let index = 0; index < frame.data.length; index += 4) {
    const [red, green, blue] = frame.data.slice(index, index + 3);
    shades.add(red);
    assert.ok(red >= green && green > blue, `${red},${green},${blue} keeps the sky's order of channels`);
  }
  assert.equal(shades.size, 2);
  assert.ok(Math.max(...shades) - Math.min(...shades) > 24, "the dots are plain to see");
});

test("the hero painting's day dither has its own light and grain", () => {
  assert.match(read("src/components/home/DitherShader.tsx"), /brightness = 0\.01,\s*contrast = 1\.08,\s*grain = 0\.78,/);
});
