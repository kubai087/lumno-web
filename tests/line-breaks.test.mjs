import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { HOME_CONTENT, getHomeContent } from "../src/lib/home-content.ts";
import { keepTogether, splitQuestions, withPlainSpaces } from "../src/lib/line-breaks.ts";
import { splitPhrases } from "../src/lib/title-pair.ts";
import { typesetHtml } from "../src/lib/typeset-html.ts";

const show = (text) => text.replaceAll("\u00a0", "_").replaceAll("\u2060", "");
const root = path.join(import.meta.dirname, "..");

test("words that read as one stay on one line, by each language's habits", () => {
  assert.equal(show(keepTogether("Вкладок много, и все под контролем", "ru")), "Вкладок много, и_все под_контролем");
  assert.equal(show(keepTogether("Changez d’onglet : la vidéo continue", "fr")), "Changez d’onglet_: la vidéo continue");
  assert.equal(show(keepTogether("Ctrl + Shift + K", "en")), "Ctrl_+_Shift_+_K");
  assert.equal(show(keepTogether("Install Lumno — it’s free", "en")), "Install Lumno_— it’s free");
  assert.equal(show(keepTogether("46 sitios como Reddit y GitHub", "es")), "46_sitios como Reddit y_GitHub");
  assert.equal(show(keepTogether("直近で開いた 5 つのタブ", "ja")), "直近で開いた 5_つのタブ");
  const twice = keepTogether(keepTogether("GPL-3.0 и на виду", "ru"), "ru");
  assert.equal(twice, keepTogether("GPL-3.0 и на виду", "ru"));
  // Search engines and shared links get the copy as written.
  assert.equal(withPlainSpaces(twice), "GPL-3.0 и на виду");
});

test("the copy reads the same with the breaks taken care of", () => {
  const plain = (value) => JSON.stringify(value).replaceAll("\u00a0", " ").replaceAll("\u2060", "");
  for (const locale of Object.keys(HOME_CONTENT)) {
    const { faqItems, openSource, ...rest } = getHomeContent(locale);
    const { faqItems: _items, openSource: _source, ...source } = HOME_CONTENT[locale];
    assert.equal(plain(rest), plain(source), locale);
  }
});

test("headings break at their one comma, sentence or dash", () => {
  const phrases = (title) => splitPhrases(title).map(({ text }) => text);
  assert.deepEqual(phrases("However many tabs, all under control"), ["However many tabs,", "all under control"]);
  assert.deepEqual(phrases("Минимализм или максимум\u00a0— решать вам"), ["Минимализм или максимум\u00a0—", "решать вам"]);
  assert.deepEqual(phrases("Selecciona texto. Pregunta a la IA."), ["Selecciona texto.", "Pregunta a la IA."]);
  assert.deepEqual(phrases("Tabs, bookmarks, history"), ["Tabs, bookmarks, history"]);
  assert.deepEqual(splitQuestions("Lumno 免费吗？需要注册吗？"), ["Lumno 免费吗？", "需要注册吗？"]);
  assert.deepEqual(splitQuestions("Is Lumno free? Do I need an account?"), ["Is Lumno free?", "Do I need an account?"]);
  assert.deepEqual(splitQuestions("Arc has shut down. Can I keep the command bar?"), ["Arc has shut down. Can I keep the command bar?"]);
});

test("long text keeps code as written and never ends on one character", () => {
  assert.equal(
    typesetHtml("<p>按 <code>Ctrl + K</code>，详见<a href=\"/x\">修改快捷键</a>。</p>", "zh-CN"),
    "<p>按 <code>Ctrl + K</code>，详见<a href=\"/x\">修改快<span class=\"keep-together\">捷键</span></a>。</p>",
  );
  const keys = '<span class="guide-keys"><kbd class="home-kbd">⌘</kbd><kbd class="home-kbd">K</kbd></span>';
  assert.equal(typesetHtml(`<p>Drücke ${keys}. Dann</p>`, "de"), `<p>Drücke <span class="keep-together">${keys}.</span> Dann</p>`);
  assert.equal(typesetHtml(`<p>${keys}를 누르면</p>`, "ko"), `<p><span class="keep-together">${keys}를</span> 누르면</p>`);
  assert.equal(typesetHtml(`<p>${keys} drücken</p>`, "de"), `<p>${keys} drücken</p>`);
  assert.equal(typesetHtml("<p>Appuyez sur Entrée !</p>", "fr"), "<p>Appuyez sur Entrée\u00a0!</p>");
});

test("long Chinese text is set flush left and fills its lines", () => {
  const css = fs.readFileSync(path.join(root, "src/styles/reading.css"), "utf8");
  // Safari's "pretty" and "balance" draw every line of a Chinese paragraph in; justifying pulls lines with code apart.
  assert.match(css, /^\.reading \{[^}]*text-wrap: wrap;/m);
  assert.match(css, /:is\(:lang\(zh\), :lang\(ja\)\) :is\(h1, h2, h3\)[^{]*\{\s*text-wrap: wrap;/);
  const guides = fs.readFileSync(path.join(root, "src/styles/guides.css"), "utf8");
  for (const source of [css, guides]) assert.doesNotMatch(source, /text-align: justify|word-break: keep-all/);
});

test("what floats at the foot of a touch screen clears its corners", () => {
  const css = (file) => fs.readFileSync(path.join(root, file), "utf8");
  assert.match(css("src/styles/theme.css"), /@media \(pointer: coarse\) \{\s*:root \{\s*--screen-foot: max\(34px, /);
  for (const file of ["src/styles/guides.css", "src/styles/drawer.css", "src/components/LanguageHint.astro", "src/components/home/ReleasePopover.astro"]) {
    assert.match(css(file), /var\(--screen-foot\)/, file);
    assert.doesNotMatch(css(file), /bottom: max\([^;]*env\(safe-area-inset-bottom/, file);
  }
});

test("no escape code is written out in the copy", () => {
  for (const file of ["src/components/home/AiIntentDemo.tsx", "src/lib/home-content.ts", "src/lib/search-placeholders.ts"]) {
    assert.doesNotMatch(fs.readFileSync(path.join(root, file), "utf8"), /\\\\u[0-9a-f]{4}/i, file);
  }
});

test("a help heading with two questions breaks between them", () => {
  assert.equal(
    typesetHtml('<h3 id="k">What is it? Can I change it?</h3><p>One? Two?</p>', "en").replaceAll("\u00a0", " "),
    '<h3 id="k"><span class="reading-question">What is it?</span> <span class="reading-question">Can I change it?</span></h3><p>One? Two?</p>',
  );
  assert.equal(typesetHtml("<h3>Is it free?</h3>", "en"), "<h3>Is it free?</h3>");
});
