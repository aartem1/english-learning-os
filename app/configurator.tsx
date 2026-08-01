"use client";

import { useMemo, useState } from "react";
import { generateConfig } from "../lib/generate-config.mjs";

type ConfigInput = {
  level: string;
  goal: string;
  focuses: string[];
  duration: number;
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
    level: "B1",
    goal: "conversation",
    focuses: ["Fluency", "Interaction"],
    duration: 15,
    feedback: "balanced",
  });
  const [tab, setTab] = useState<"instructions" | "profile">("instructions");
  const [copied, setCopied] = useState(false);
  const output = useMemo(() => generateConfig(input), [input]);
  const visible = tab === "instructions" ? output.instructions : output.profile;

  function toggleFocus(value: string) {
    setInput((current) => ({
      ...current,
      focuses: current.focuses.includes(value)
        ? current.focuses.filter((item) => item !== value)
        : [...current.focuses, value],
    }));
  }

  async function copy() {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(visible);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = visible;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      textArea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="configurator">
      <form className="config-form" onSubmit={(event) => event.preventDefault()}>
        <div className="field">
          <label htmlFor="level">Approximate starting level</label>
          <select id="level" value={input.level} onChange={(event) => setInput({...input, level: event.target.value})}>
            <option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option><option>Not sure</option>
          </select>
          <small>A starting hypothesis, never a fixed difficulty label.</small>
        </div>

        <fieldset className="field">
          <legend>Main goal</legend>
          <div className="choice-stack">
            {goals.map(([value, label]) => (
              <label className={input.goal === value ? "choice active" : "choice"} key={value}>
                <input type="radio" name="goal" checked={input.goal === value} onChange={() => setInput({...input, goal: value})} />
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
          <input id="duration" type="range" min="5" max="30" step="5" value={input.duration} onChange={(event) => setInput({...input, duration: Number(event.target.value)})} />
        </div>

        <div className="field">
          <label htmlFor="feedback">Feedback style</label>
          <select id="feedback" value={input.feedback} onChange={(event) => setInput({...input, feedback: event.target.value})}>
            <option value="gentle">Gentle — one essential change</option>
            <option value="balanced">Balanced — one required, one optional</option>
            <option value="direct">Direct — concise and explicit</option>
          </select>
        </div>
      </form>

      <div className="config-output">
        <div className="output-head">
          <div className="output-tabs" role="tablist" aria-label="Generated documents">
            <button role="tab" aria-selected={tab === "instructions"} onClick={() => setTab("instructions")}>Project Instructions</button>
            <button role="tab" aria-selected={tab === "profile"} onClick={() => setTab("profile")}>Learner Profile</button>
          </div>
          <button className="copy-button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
        </div>
        <pre tabIndex={0}>{visible}</pre>
        <div className="output-foot"><span><i /> Generated on this device</span><span>{visible.length.toLocaleString()} characters</span></div>
      </div>
    </div>
  );
}
