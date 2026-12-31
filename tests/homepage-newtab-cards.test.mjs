import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const workspaceRoot = path.resolve(import.meta.dirname, "..");
const readSource = (file) => fs.readFileSync(path.join(workspaceRoot, file), "utf8");

test("new tab drawings show the visitor's own time", () => {
  assert.match(readSource("src/pages/index.astro"), /import "\.\.\/scripts\/live-clock";/);
  const files = ["src/components/home/NewTabMock.tsx", ...fs.readdirSync(path.join(workspaceRoot, "src/components/home/newtab"))
    .filter((file) => file.endsWith(".astro"))
    .map((file) => `src/components/home/newtab/${file}`)];
  let clocks = 0;
  for (const file of files) {
    for (const [tag] of readSource(file).matchAll(/<(?:p|time) class(?:Name)?="(?:nts-clock|nt-mock__time)"[^>]*>/g)) {
      clocks += 1;
      assert.match(tag, /data-live-clock/, `${file} has a clock that stands still`);
    }
    assert.doesNotMatch(readSource(file), /textContent = [^\n]*\d\d:\d\d/);
  }
  assert.ok(clocks >= 6);
  assert.match(readSource("src/components/ui/shot-clock.tsx"), /className="hero-parallax__clock"[\s\S]*?data-live-clock=""\s*suppressHydrationWarning/);
  assert.match(readSource("src/pages/index.astro"), /clock: PARALLAX_CLOCKS\[index \+ 1\]/);
});

test("the new tab section shows the cards before the wallpaper filters", () => {
  const section = readSource("src/components/home/sections/NewTabSection.astro");
  assert.ok(section.indexOf("<NewTabCarousel ") > 0);
  assert.ok(section.indexOf("<NewTabCarousel ") < section.indexOf('<div class="nt-part">'));
});

test("new tab cards crop a whole page at the card's own edge", () => {
  const card = readSource("src/components/home/newtab/NewTabFeatureCard.astro");
  assert.match(card, /\.ntf-page \{[^}]*inset: var\(--home-art-gap\) 0 0 var\(--pad\);/);
  assert.match(readSource("src/styles/home.css"), /\.home-card::after \{[^}]*box-shadow: inset 0 0 0 var\(--home-outline-width\) var\(--home-card-edge\);/);
  assert.match(readSource("src/components/home/newtab/newtab-scene.css"), /\.nts-scene \{[^}]*--page-w: \d+px;/);
});
