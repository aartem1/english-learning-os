"use client";

import { useMemo, useState } from "react";
import { generateBootstrapPrompt } from "../lib/generate-config.mjs";

type ConfigInput = {
  platform: "chatgpt" | "claude";
  level: string;
  goal: string;
  focuses: string[];
  duration: number;
  frequency: number;
  format: "voice" | "mixed" | "text";
  feedback: string;
};

const goals = [
  ["conversation", "Everyday conversation"],
  ["travel", "Travel and practical situations"],
  ["media", "Understand media and discuss ideas"],
  ["writing", "Clear everyday writing"],
];

const focuses = ["Fluency", "Grammar", "Vocabulary", "Listening", "Interaction", "Writing"];

export function Configurator() {
  const [input, setInput] = useState<ConfigInput>({
    platform: "chatgpt",
    level: "B1",
    goal: "conversation",
    focuses: ["Fluency", "Interaction"],
    duration: 15,
    frequency: 3,
    format: "mixed",
    feedback: "balanced",
  });
  const [copied, setCopied] = useState(false);
  const prompt = useMemo(() => generateBootstrapPrompt(input), [input]);

  function toggleFocus(value: string) {
    setInput((current) => ({
      ...current,
      focuses: current.focuses.includes(value)
        ? current.focuses.filter((item) => item !== value)
        : [...current.focuses, value],
    }));
  }

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(prompt);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = prompt;
        textArea.style.cssText = "position:fixed;opacity:0;pointer-events:none";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="configurator">
      <form className="config-form" onSubmit={(event) => event.preventDefault()}>
        <fieldset className="field">
          <legend>Where will you paste the prompt?</legend>
          <div className="choice-stack">
            {(["chatgpt", "claude"] as const).map((platform) => (
              <label className={input.platform === platform ? "choice active" : "choice"} key={platform}>
                <input
                  type="radio"
                  name="platform"
                  checked={input.platform === platform}
                  onChange={() => setInput((current) => ({ ...current, platform }))}
                />
                <span>{platform === "chatgpt" ? "ChatGPT" : "Claude"}</span><i />
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="level">Approximate starting level</label>
          <select id="level" value={input.level} onChange={(event) => setInput((current) => ({...current, level: event.target.value}))}>
            <option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option><option>Not sure</option>
          </select>
          <small>A starting hypothesis, never a permanent difficulty label.</small>
        </div>

        <fieldset className="field">
          <legend>Main goal</legend>
          <div className="choice-stack">
            {goals.map(([value, label]) => (
              <label className={input.goal === value ? "choice active" : "choice"} key={value}>
                <input type="radio" name="goal" checked={input.goal === value} onChange={() => setInput((current) => ({...current, goal: value}))} />
                <span>{label}</span><i />
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend>Current focus</legend>
          <div className="chip-list">
            {focuses.map((focus) => (
              <label className={input.focuses.includes(focus) ? "chip active" : "chip"} key={focus}>
                <input type="checkbox" checked={input.focuses.includes(focus)} onChange={() => toggleFocus(focus)} />{focus}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field range-field">
          <div><label htmlFor="duration">Typical session</label><output>{input.duration} min</output></div>
          <input id="duration" type="range" min="5" max="30" step="5" value={input.duration} onChange={(event) => setInput((current) => ({...current, duration: Number(event.target.value)}))} />
        </div>

        <div className="field range-field">
          <div><label htmlFor="frequency">Sessions per week</label><output>{input.frequency}</output></div>
          <input id="frequency" type="range" min="1" max="7" step="1" value={input.frequency} onChange={(event) => setInput((current) => ({...current, frequency: Number(event.target.value)}))} />
        </div>

        <div className="field">
          <label htmlFor="format">Practice format</label>
          <select id="format" value={input.format} onChange={(event) => setInput((current) => ({...current, format: event.target.value as ConfigInput["format"]}))}>
            <option value="voice">Voice first</option>
            <option value="mixed">Voice and text</option>
            <option value="text">Text first</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="feedback">Feedback style</label>
          <select id="feedback" value={input.feedback} onChange={(event) => setInput((current) => ({...current, feedback: event.target.value}))}>
            <option value="gentle">Gentle — one essential change</option>
            <option value="balanced">Balanced — one required, one optional</option>
            <option value="direct">Direct — concise and explicit</option>
          </select>
        </div>
      </form>

      <div className="config-output">
        <div className="output-head">
          <div className="output-label"><span>MASTER SETUP PROMPT</span><small>{input.platform === "chatgpt" ? "FOR CHATGPT" : "FOR CLAUDE"}</small></div>
          <button className="copy-button" type="button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy prompt"}</button>
        </div>
        <pre tabIndex={0}>{prompt}</pre>
        <div className="output-foot"><span><i /> Generated on this device</span><span>{prompt.length.toLocaleString()} characters</span></div>
      </div>
    </div>
  );
}
