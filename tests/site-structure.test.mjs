import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("serves each locale from a root layout with the correct document language", async () => {
  const [englishLayout, russianLayout] = await Promise.all([
    read("app/(en)/layout.tsx"),
    read("app/(ru)/layout.tsx"),
  ]);

  assert.match(englishLayout, /<RootDocument lang="en">/);
  assert.match(russianLayout, /<RootDocument lang="ru">/);
});

test("keeps production metadata free of development preview markers", async () => {
  const files = await Promise.all([
    read("app/(en)/layout.tsx"),
    read("app/(ru)/layout.tsx"),
    read("app/root-document.tsx"),
  ]);

  assert.doesNotMatch(files.join("\n"), /codex-preview|development/);
});
