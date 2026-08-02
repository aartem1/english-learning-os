import assert from "node:assert/strict";
import test from "node:test";
import { generateBootstrapPrompt } from "../lib/generate-config.mjs";

test("generates a self-contained ChatGPT setup prompt", () => {
  const prompt = generateBootstrapPrompt({
    platform: "chatgpt",
    level: "B2",
    goal: "media",
    customGoal: "",
    focuses: ["Listening comprehension", "Active vocabulary"],
    duration: 20,
    frequency: 4,
    format: "voice",
    feedback: "direct",
  });

  assert.match(prompt, /materials needed for a ChatGPT Project/);
  assert.match(prompt, /Approximate starting level: B2/);
  assert.match(prompt, /Typical session: 20 minutes, about 4 times per week/);
  assert.match(prompt, /Listening comprehension, Active vocabulary/);
  assert.match(prompt, /SESSIONS — primary lesson history/);
  assert.match(prompt, /MANUAL SETUP GUIDE/);
  assert.match(prompt, /Never claim that Notion is connected/);
});

test("adapts platform copy and uses safe defaults", () => {
  const prompt = generateBootstrapPrompt({
    platform: "claude",
    level: "Not sure",
    goal: "unknown",
    customGoal: "",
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
  assert.match(prompt, /mix of dictated and typed answers/);
  assert.match(prompt, /one required correction/);
});

test("preserves a custom learning goal", () => {
  const prompt = generateBootstrapPrompt({
    platform: "chatgpt",
    level: "A2",
    goal: "custom",
    customGoal: "follow guided museum tours and ask detailed questions",
    focuses: ["Listening comprehension", "Everyday phrases"],
    duration: 10,
    frequency: 2,
    format: "mixed",
    feedback: "gentle",
  });

  assert.match(prompt, /Main goal: follow guided museum tours and ask detailed questions/);
});

test("generates Russian-facing setup configuration", () => {
  const prompt = generateBootstrapPrompt({
    locale: "ru",
    platform: "chatgpt",
    level: "B1",
    goal: "travel",
    customGoal: "",
    focuses: ["fluency", "listening"],
    duration: 15,
    frequency: 3,
    format: "mixed",
    feedback: "balanced",
  });

  assert.match(prompt, /write all user-facing setup materials in Russian/);
  assert.match(prompt, /самостоятельно и понятно решать практические задачи в поездках/);
  assert.match(prompt, /беглая связная речь, понимание на слух/);
});

test("generates a fully English process independently of the website locale", () => {
  const prompt = generateBootstrapPrompt({
    locale: "en",
    platform: "chatgpt",
    level: "B1",
    goal: "travel",
    customGoal: "",
    focuses: ["fluency", "listening"],
    duration: 15,
    frequency: 3,
    format: "mixed",
    feedback: "balanced",
  });

  assert.match(prompt, /Use English only for the entire process/);
  assert.match(prompt, /English only, including explanations and feedback/);
  assert.match(prompt, /handle travel and practical situations clearly and independently/);
  assert.match(prompt, /Speaking fluency, Listening comprehension/);
  assert.doesNotMatch(prompt, /[А-Яа-яЁё]/);
});

test("defines the voice-first workflow without depending on real-time tools", () => {
  const prompt = generateBootstrapPrompt({
    locale: "en",
    platform: "chatgpt",
    level: "B1",
    goal: "conversation",
    customGoal: "",
    focuses: ["fluency", "interaction"],
    duration: 15,
    frequency: 3,
    format: "voice",
    feedback: "balanced",
  });

  assert.match(prompt, /dictates into the normal project chat/);
  assert.match(prompt, /Read Aloud/);
  assert.match(prompt, /If connected tools are unavailable there/);
  assert.match(prompt, /Do not assess pronunciation.*from a text transcript/);
});
