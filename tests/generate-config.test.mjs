import assert from "node:assert/strict";
import test from "node:test";
import { generateConfig } from "../lib/generate-config.mjs";

test("generates both documents from configuration", () => {
  const result = generateConfig({
    level: "B2",
    goal: "media",
    focuses: ["Listening", "Vocabulary"],
    duration: 20,
    feedback: "direct",
  });

  assert.match(result.instructions, /approximate starting level is B2/);
  assert.match(result.instructions, /Typical session: 20 minutes/);
  assert.match(result.instructions, /Listening, Vocabulary/);
  assert.match(result.profile, /understand English-language media/i);
});

test("uses safe defaults for unknown values and empty focus", () => {
  const result = generateConfig({
    level: "Not sure",
    goal: "unknown",
    focuses: [],
    duration: 10,
    feedback: "unknown",
  });

  assert.match(result.instructions, /everyday conversations/);
  assert.match(result.instructions, /balanced communication skills/);
  assert.match(result.instructions, /one required correction/);
});
