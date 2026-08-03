import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { generateBootstrapPrompt } from "../lib/generate-config.mjs";
import { METHOD_SOURCE, METHOD_VERSION } from "../lib/method-source.mjs";

const base = {
  locale: "en",
  platform: "chatgpt",
  level: "B1",
  goal: "conversation",
  customGoal: "",
  focuses: ["fluency"],
  duration: 15,
  frequency: 3,
  format: "voice",
  feedback: "balanced",
};

test("generates a self-contained ChatGPT setup prompt", () => {
  const prompt = generateBootstrapPrompt({
    ...base,
    level: "B2",
    goal: "media",
    focuses: ["listening", "vocabulary"],
    duration: 20,
    frequency: 4,
    feedback: "direct",
  });

  assert.match(prompt, /materials needed for a ChatGPT Project/);
  assert.match(prompt, /Approximate starting level: B2/);
  assert.match(prompt, /Typical session: 20 minutes, about 4 times per week/);
  assert.match(prompt, /Listening comprehension, Active vocabulary/);
  assert.match(prompt, new RegExp(`method ${METHOD_VERSION.replaceAll(".", "\\.")}`));
  assert.match(prompt, /Listening priority: include a dedicated comprehension task about every 3–4 meaningful Sessions/);
  assert.match(prompt, /SESSIONS — primary lesson history/);
  assert.match(prompt, /MANUAL SETUP GUIDE/);
  assert.match(prompt, /Never claim that Notion is connected/);
});

test("adapts platform copy and uses safe defaults", () => {
  const prompt = generateBootstrapPrompt({
    ...base,
    platform: "claude",
    level: "Not sure",
    goal: "unknown",
    focuses: [],
    duration: Number.NaN,
    frequency: Number.NaN,
    format: "unknown",
    feedback: "unknown",
  });

  assert.match(prompt, /materials needed for a Claude Project/);
  assert.match(prompt, /everyday conversations/);
  assert.match(prompt, /balanced communication skills/);
  assert.match(prompt, /15 minutes, about 3 times per week/);
  assert.match(prompt, /voice-first practice through dictation/);
  assert.match(prompt, /one required correction/);
});

test("preserves a custom learning goal", () => {
  const prompt = generateBootstrapPrompt({
    ...base,
    level: "A2",
    goal: "custom",
    customGoal: "follow guided museum tours and ask detailed questions",
    focuses: ["listening", "phrases"],
    duration: 10,
    frequency: 2,
    format: "mixed",
    feedback: "gentle",
  });

  assert.match(prompt, /Main goal: follow guided museum tours and ask detailed questions/);
});

test("generates Russian-facing setup configuration", () => {
  const prompt = generateBootstrapPrompt({
    ...base,
    locale: "ru",
    goal: "travel",
    focuses: ["fluency", "listening"],
    format: "mixed",
  });

  assert.match(prompt, /write all user-facing setup materials in Russian/);
  assert.match(prompt, /самостоятельно и понятно решать практические задачи в поездках/);
  assert.match(prompt, /беглая связная речь, понимание на слух/);
});

test("generates a fully English process independently of the website locale", () => {
  const prompt = generateBootstrapPrompt({ ...base, goal: "travel", focuses: ["fluency", "listening"], format: "mixed" });

  assert.match(prompt, /Use English only for the entire process/);
  assert.match(prompt, /English only, including explanations and feedback/);
  assert.match(prompt, /handle travel and practical situations clearly and independently/);
  assert.match(prompt, /Speaking fluency, Listening comprehension/);
  assert.doesNotMatch(prompt, /[А-Яа-яЁё]/);
});

test("defines the voice-first workflow without depending on real-time tools", () => {
  const prompt = generateBootstrapPrompt({ ...base, focuses: ["fluency", "interaction"] });

  assert.match(prompt, /voice input plus Read Aloud in the normal project chat by default/i);
  assert.match(prompt, /One typed response does not switch the lesson to text/);
  assert.match(prompt, /If synchronisation tools are unavailable/);
  assert.match(prompt, /Do not assess pronunciation.*from a transcript/);
});

test("turns selected priorities into deterministic lesson behaviour", () => {
  const prompt = generateBootstrapPrompt({ ...base, focuses: ["fluency", "interaction", "listening"] });

  assert.match(prompt, /60–90 seconds for the initial attempt/);
  assert.match(prompt, /allow 2–3 exchanges before feedback/);
  assert.match(prompt, /60–90 second or 100–160 word passage/);
});

test("scales calibration to selected duration", () => {
  assert.match(generateBootstrapPrompt({ ...base, duration: 5 }), /Use two components/);
  assert.match(generateBootstrapPrompt({ ...base, duration: 15 }), /Use three components/);
  assert.match(generateBootstrapPrompt({ ...base, duration: 20 }), /Use all four components/);
});

test("keeps skill, strand, channel, and duration separate", () => {
  const prompt = generateBootstrapPrompt({ ...base, goal: "general", focuses: [] });

  assert.match(prompt, /Duration: number in minutes/);
  assert.match(prompt, /Channel: select \[Voice, Text, Mixed\]/);
  assert.match(prompt, /Primary Skill: select \[Speaking, Listening, Interaction/);
  assert.match(prompt, /Learning Strand: select \[Meaning-focused Input, Meaning-focused Output, Language Focus, Fluency Development\]/);
});

test("keeps the copy-ready Method Source synchronised with the canonical source", async () => {
  const template = await readFile(new URL("../templates/method-source.md", import.meta.url), "utf8");
  assert.equal(template, `${METHOD_SOURCE.trimEnd()}\n`);
  assert.match(template, new RegExp(`Method version: ${METHOD_VERSION.replaceAll(".", "\\.")}`));
});
