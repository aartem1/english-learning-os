import assert from "node:assert/strict";
import test from "node:test";
import { generateBootstrapPrompt } from "../lib/generate-config.mjs";

test("generates a self-contained ChatGPT setup prompt", () => {
  const prompt = generateBootstrapPrompt({
    platform: "chatgpt",
    level: "B2",
    goal: "media",
    focuses: ["Listening", "Vocabulary"],
    duration: 20,
    frequency: 4,
    format: "voice",
    feedback: "direct",
  });

  assert.match(prompt, /runtime materials for a ChatGPT Project/);
  assert.match(prompt, /Approximate starting level: B2/);
  assert.match(prompt, /Typical session: 20 minutes, about 4 times per week/);
  assert.match(prompt, /Listening, Vocabulary/);
  assert.match(prompt, /SESSIONS — authoritative history/);
  assert.match(prompt, /MANUAL SETUP GUIDE/);
  assert.match(prompt, /Never claim that Notion is connected/);
});

test("adapts platform copy and uses safe defaults", () => {
  const prompt = generateBootstrapPrompt({
    platform: "claude",
    level: "Not sure",
    goal: "unknown",
    focuses: [],
    duration: Number.NaN,
    frequency: Number.NaN,
    format: "unknown",
    feedback: "unknown",
  });

  assert.match(prompt, /runtime materials for a Claude Project/);
  assert.match(prompt, /everyday conversations/);
  assert.match(prompt, /balanced communication skills/);
  assert.match(prompt, /15 minutes, about 3 times per week/);
  assert.match(prompt, /mix of voice and text/);
  assert.match(prompt, /one required correction/);
});
