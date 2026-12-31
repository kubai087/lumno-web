// Renders the social preview images from the English homepage: the hero's dithered
// painting, its slogan and icon, and the command bar panel, all in the site's own styles.
// Rerun when the slogan or that panel changes, with a new date so that the networks
// fetch the new pictures, and put the same date in src/lib/seo.ts:
//   npm i --no-save playwright && npx playwright install chromium
//   npm run dev
//   node scripts/build-og-images.mjs 20261231 [http://localhost:4321]
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const [date, origin = "http://localhost:4321"] = process.argv.slice(2);
if (!/^\d{8}$/.test(date ?? "")) throw new Error("Usage: node scripts/build-og-images.mjs <yyyymmdd> [dev server]");
const out = fileURLToPath(new URL("../public/assets/", import.meta.url));

// top: above the slogan; title: its size; line: the tagline's; panel: the panel's place, scale and width as drawn
// (wide pictures end it under its third result); x: the part of the painting to keep.
const PICTURES = [
  { name: "og-image", width: 1200, height: 630, top: 48, title: 94, line: 27, gap: 20, panelTop: 332, scale: 1.25, panel: 660, x: 0.5 },
  { name: "og-image-twitter", width: 1200, height: 600, top: 42, title: 88, line: 26, gap: 18, panelTop: 308, scale: 1.23, panel: 660, x: 0.5 },
  { name: "og-image-square", width: 1200, height: 1200, top: 104, title: 126, line: 36, gap: 30, panelTop: 494, scale: 1.6, panel: 640, x: 0.66 },
];
const TAGLINE = "Lumno, a browser command bar and new tab";

const browser = await chromium.launch();
for (const picture of PICTURES) {
  const page = await browser.newPage({
    viewport: { width: picture.width, height: picture.height },
    locale: "en-US",
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  await page.goto(`${origin}/en/`, { waitUntil: "load" });
  await page.evaluate(async ({ picture, tagline }) => {
    const { buildDitherTable, paintDitheredImage, DAY_CELL } = await import("/src/lib/ordered-dither.ts");
    const [lead, accent] = [...document.querySelectorAll(".hero-title-serif .hero-title-segment")].map((node) => node.textContent.trim());
    const icon = document.querySelector(".hero-title-app-icon svg").outerHTML;
    const panel = document.querySelector('[data-bento-demo="search"] .ov').cloneNode(true);
    panel.querySelectorAll("img").forEach((image) => (image.loading = "eager"));

    const card = document.createElement("div");
    card.id = "og";
    card.innerHTML = `
      <style>
        html { overflow: hidden !important; scrollbar-gutter: auto !important; }
        #og { position: fixed; inset: 0; z-index: 2147483647; overflow: hidden; background: #fff; }
        #og canvas { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; }
        #og .veil { position: absolute; inset: 0; background: radial-gradient(ellipse 56% 46% at 50% ${((picture.top + picture.title) / picture.height) * 100}%, rgba(250, 250, 246, 0.82), rgba(250, 250, 246, 0) 100%); }
        #og .copy { position: absolute; top: ${picture.top}px; left: 0; right: 0; }
        #og .slogan { display: grid; grid-template-columns: auto auto; justify-content: center; align-items: center; column-gap: 0.16em; font: 500 ${picture.title}px/1.02 "EB Garamond"; letter-spacing: -0.025em; white-space: nowrap; }
        #og .slogan > * { -webkit-background-clip: text; background-clip: text; color: transparent; }
        #og .lead { padding: 0.1em 0.12em 0.2em 0.04em; margin: -0.1em -0.12em -0.2em -0.04em; background-image: var(--home-title-ink); }
        #og .accent { grid-area: 2 / 1 / 3 / 3; justify-self: start; padding: 0.2em 0.2em 0.24em 0.04em; margin: -0.29em -0.08em -0.24em calc((var(--slogan-step) - 0.04) * 1em); background-image: var(--home-title-ink-soft); font: italic 600 1.18em/1 "Cormorant Garamond"; letter-spacing: -0.005em; word-spacing: var(--accent-word-spacing); }
        #og .icon { position: relative; width: 0.74em; height: 0.74em; translate: 0 -0.12em; rotate: 4deg; }
        #og .icon svg { position: absolute; width: calc(100% * 63 / 48); height: calc(100% * 69 / 48); left: calc(100% * -13 / 48); top: calc(100% * -1 / 48); }
        #og .line { margin: ${picture.gap}px 0 0; color: var(--home-ink-soft); font: 500 ${picture.line}px/1.4 "Open Sans"; text-align: center; }
        #og .panel { position: absolute; top: ${picture.panelTop}px; left: 50%; width: ${picture.panel}px; translate: -50% 0; transform: scale(${picture.scale}); transform-origin: 50% 0; container-type: inline-size; }
        #og .ov-caret { animation: none; }
      </style>
      <canvas></canvas><div class="veil"></div>
      <div class="copy">
        <div class="slogan"><span class="lead"></span><span class="icon">${icon}</span><span class="accent"></span></div>
        <p class="line"></p>
      </div>
      <div class="panel"></div>`;
    card.querySelector(".lead").textContent = lead;
    card.querySelector(".accent").textContent = accent;
    card.querySelector(".line").textContent = tagline;
    card.querySelector(".panel").append(panel);
    document.body.append(card);

    // The hero's own grain (DitherShader.tsx), with the meadow at the foot.
    const painting = new Image();
    painting.src = "/assets/settings-bg-light-monet-newtab.webp";
    await painting.decode();
    const table = buildDitherTable({ brightness: 0.01, contrast: 1.08, grain: 0.78 });
    paintDitheredImage(card.querySelector("canvas"), painting, picture.width, picture.height, DAY_CELL, table, { x: picture.x, y: 1 });
    await document.fonts.ready;
    await Promise.all([...card.querySelectorAll("img")].map((image) => image.decode()));
  }, { picture, tagline: TAGLINE });
  await page.addStyleTag({ content: "astro-dev-toolbar { display: none; }" });
  await page.waitForTimeout(300);
  const file = `${picture.name}-${date}.png`;
  await sharp(await page.screenshot({ animations: "disabled" })).png({ compressionLevel: 9 }).toFile(out + file);
  console.log(`${file} (${picture.width}x${picture.height})`);
  await page.close();
}
await browser.close();
