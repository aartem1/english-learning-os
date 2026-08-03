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

test("loads Vercel Web Analytics once from the shared document", async () => {
  const rootDocument = await read("app/root-document.tsx");

  assert.match(rootDocument, /@vercel\/analytics\/next/);
  assert.equal(rootDocument.match(/<Analytics \/>/g)?.length, 1);
});

test("uses voice-first defaults and does not offer pronunciation as a focus", async () => {
  const configurator = await read("app/configurator.tsx");

  assert.match(configurator, /format: "voice"/);
  assert.doesNotMatch(configurator, /"pronunciation"/i);
  assert.doesNotMatch(configurator, /"Произношение"/i);
});

test("explains Notion capabilities and separates Read Aloud from listening evidence", async () => {
  const [home, configurator] = await Promise.all([
    read("app/home-page.tsx"),
    read("app/configurator.tsx"),
  ]);

  assert.match(home, /read and write access/);
  assert.match(home, /Read Aloud is delivery, not a listening test/);
  assert.match(home, /Read Aloud — способ подачи, а не проверка аудирования/);
  assert.match(configurator, /read-only connection/);
});
