import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const workspaceRoot = path.resolve(import.meta.dirname, "..");
const source = fs.readFileSync(path.join(workspaceRoot, "src/pages/index.astro"), "utf8");
const contentSource = fs.readFileSync(
  path.join(workspaceRoot, "src/lib/home-content.ts"),
  "utf8",
);

test("simplified Chinese hero title wraps only at its comma", () => {
  // CJK titles (zh, ja, ko) break after their first comma: ，、 or Korean ",".
  assert.match(source, /localeScript === "cjk" \? content\.heroTitle\.search\(\/\[，、,\]\/\) : -1/);
  assert.match(source, /const heroTitleSeparator = heroTitleCommaIndex >= 0/);
  assert.match(source, /content\.heroTitle\.slice\(0, heroTitleCommaIndex\)/);
  assert.match(source, /"hero-title-has-break": heroTitleSegments\.length > 1,/);
  assert.match(source, /<span class="hero-title-separator">\{heroTitleSeparator\}<\/span>/);
  assert.match(
    source,
    /\.hero-title-has-break \.hero-title-segment\s*\{[\s\S]*?display:\s*inline-block;[\s\S]*?white-space:\s*nowrap;/,
  );
  assert.match(
    source,
    /@media \(max-width:\s*760px\)[\s\S]*?\.hero-title-separator\s*\{[\s\S]*?display:\s*none;/,
  );
});

test("simplified Chinese hero title renders one uninterrupted text style", () => {
  assert.match(source, /<span class="hero-title-segment">\s*\{segment\}/);
  assert.doesNotMatch(source, /heroTitleRotation|heroTitleHighlightedWord|hero-title-rotator/);
  assert.doesNotMatch(source, /HeroTitleRotator|AnimatePresence|is-entering-ready|hero-title-word-enter|hero-title-word-exit/);
});

test("mobile hero copy preserves curved-screen safe spacing", () => {
  assert.match(
    source,
    /@media \(max-width:\s*760px\)[\s\S]*?\.hero-copy\s*\{[\s\S]*?padding-left:\s*max\(8px,\s*env\(safe-area-inset-left\)\);[\s\S]*?padding-right:\s*max\(8px,\s*env\(safe-area-inset-right\)\);/,
  );
  assert.match(source, /font-size:\s*clamp\(34px,\s*10vw,\s*44px\);/);
});

test("hero description is two short lines that break at punctuation in Chinese", () => {
  const descriptionsWithLineBreak = contentSource.match(/heroDescription:\s*\n\s*"[^"\n]*\\n[^"\n]*"/g);

  // One per locale.
  assert.equal(descriptionsWithLineBreak?.length, 10);
  assert.match(contentSource, /"Lumno\\u00A0是开源极简的网页命令栏\\u200B与新标签页提效插件\\n按下快捷键，直接搜标签页、书签和历史记录"/);
  assert.match(source, /<CopyLines text=\{content\.heroDescription\} \/>/);
  assert.match(source, /\.hero-copy > p\s*\{[\s\S]*?text-wrap:\s*balance;/);
  assert.match(source, /\.hero-description \.home-copy-line \+ \.home-copy-line\s*\{[\s\S]*?margin-top:\s*8px;/);
});

test("English hero uses the editorial serif slogan", () => {
  assert.match(contentSource, /heroTitle: "The whole browser, at your command\.",/);
  assert.match(contentSource, /heroTitleSerif: \{ lead: "The whole browser,", accent: "at your command\." \}/);
  assert.match(source, /import "@fontsource\/eb-garamond\/500\.css";/);
  assert.match(source, /import "@fontsource\/cormorant-garamond\/600-italic\.css";/);
  assert.match(source, /\.hero-title-serif-accent\s*\{[\s\S]*?font-style:\s*italic;/);
});

test("serif hero reads on one line on wide screens, closed by the app icon", () => {
  assert.match(source, /\.hero-copy h1\.hero-title-serif \{[\s\S]*?display: flex;[\s\S]*?flex-wrap: wrap;[\s\S]*?width: var\(--hero-serif-width\);/);
  assert.match(source, /\.hero-title-serif \.hero-title-line \{[\s\S]*?white-space: nowrap;/);
  assert.match(source, /<span class="hero-title-segment">\{content\.heroTitleSerif\.accent\}<\/span>\s*<span class="hero-title-app-icon" aria-hidden="true"/);
  assert.doesNotMatch(source, /hero-serif-mark/);
});

test("serif hero gives accented italic lines room to clear the lead's descenders", () => {
  // es/fr/pt-BR/ru accents (ó, à, й) would otherwise collide with g/p/y above.
  // English: the lead's comma tail would otherwise touch the italic "d" below.
  assert.match(source, /\.hero-title-serif-accent\s*\{[\s\S]*?margin-top:\s*-0\.02em;/);
  assert.match(source, /\/\\p\{M\}\/u\.test\(content\.heroTitleSerif\.accent\.normalize\("NFD"\)\)/);
  assert.match(source, /"hero-title-serif-marked": heroSerifAccentHasMarks,/);
  assert.match(source, /\.hero-title-serif-marked \.hero-title-serif-accent\s*\{[\s\S]*?margin-top:\s*0\.1em;/);
});
