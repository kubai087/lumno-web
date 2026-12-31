import assert from "node:assert/strict";
import test from "node:test";
import { splitLongClauses } from "../src/lib/cjk-breaks.ts";
import { splitTitleClauses } from "../src/lib/title-pair.ts";

const clauses = (title) => splitTitleClauses(title).map(({ text, comma }) => text + comma);

test("CJK titles break at the clause, not inside a list", () => {
  assert.deepEqual(clauses("让浏览器的一切，一搜即达"), ["让浏览器的一切，", "一搜即达"]);
  assert.deepEqual(clauses("分頁、書籤、瀏覽紀錄，一搜就有"), ["分頁、書籤、瀏覽紀錄，", "一搜就有"]);
  assert.deepEqual(clauses("ブラウザのすべてを、キーひとつで。"), ["ブラウザのすべてを、", "キーひとつで。"]);
  assert.deepEqual(clauses("텍스트를 선택하고, 바로 AI에게"), ["텍스트를 선택하고,", "바로 AI에게"]);
  assert.deepEqual(clauses("The whole browser, at your command."), ["The whole browser, at your command."]);
});

test("long Chinese clauses only gain breaks between words", () => {
  const long = "为什么有些页面按快捷键会打开新标签页？";
  const parts = splitLongClauses(long, 14);
  assert.equal(parts.join(""), long);
  assert.ok(parts.length > 1);
  assert.ok(parts.every((part) => !/^[，。？！、]/.test(part)));
  assert.ok(!parts.some((part) => part.endsWith("标签") || part.startsWith("签页")));
  assert.deepEqual(splitLongClauses("短句不拆分", 14), ["短句不拆分"]);
  assert.deepEqual(splitLongClauses("A long English question stays whole", 14), ["A long English question stays whole"]);
});
