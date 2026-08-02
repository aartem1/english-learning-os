"use client";

import { useMemo, useState } from "react";
import { generateBootstrapPrompt } from "../lib/generate-config.mjs";
import type { Locale } from "./home-page";

type ConfigInput = {
  platform: "chatgpt" | "claude";
  systemLanguage: "en" | "ru";
  level: string;
  goal: string;
  customGoal: string;
  focuses: string[];
  duration: number;
  frequency: number;
  format: "voice" | "mixed" | "text";
  feedback: string;
};

const goalKeys = ["conversation", "travel", "media", "reading", "writing", "exam", "general", "custom"] as const;
const focusKeys = ["speaking", "conversation", "listening", "pronunciation", "grammar", "vocabulary", "reading", "writing", "phrases", "confidence"] as const;

const ui = {
  en: {
    paste: "Where will you paste the prompt?", level: "Approximate starting level", unsure: "Not sure", levelNote: "A starting hypothesis, never a permanent difficulty label.",
    systemLanguage: "Setup and learning language", systemLanguageHelp: "Controls the generated prompt, setup conversation, Notion materials, explanations, feedback, and lessons — independently of this website's language.", languages: ["English only", "Russian setup and explanations"],
    goal: "Learning goal", goalLead: "The outcome you want.", goalHelp: "Choose the real-life result English should help you achieve.",
    goals: ["Speak comfortably in everyday situations", "Handle travel independently", "Understand films, videos, and podcasts", "Read books, articles, and websites", "Write clear messages and emails", "Prepare for an English exam", "Improve and maintain general English", "Something else"],
    describe: "Describe your goal", placeholder: "For example: follow guided museum tours and ask detailed questions", customNote: "Write a concrete situation or result. The prompt will keep your wording.", customEnglishNote: "To keep the entire prompt in English, write the custom goal in English.", customEnglishError: "Write the goal in English",
    priority: "Priority skills", priorityLead: "What to practise more often.", priorityHelp: "Choose up to three skills for the next lessons. The tutor still keeps the rest in balance.",
    focuses: ["Speaking fluency", "Conversation skills", "Listening comprehension", "Pronunciation", "Grammar accuracy", "Active vocabulary", "Reading comprehension", "Writing", "Everyday phrases", "Confidence and hesitation"],
    selected: "selected", session: "Typical session", min: "min", frequency: "Sessions per week", format: "Practice format", formats: ["Voice first", "Voice and text", "Text first"], feedback: "Feedback style", feedbacks: ["Gentle — one essential change", "Balanced — one required, one optional", "Direct — concise and explicit"],
    prompt: "MASTER SETUP PROMPT", for: "FOR", addGoal: "Add your goal", copied: "Copied", copy: "Copy prompt", local: "Generated on this device", chars: "characters",
  },
  ru: {
    paste: "Куда вы вставите промпт?", level: "Примерный начальный уровень", unsure: "Не уверен(а)", levelNote: "Это стартовая гипотеза, а не постоянное ограничение сложности.",
    systemLanguage: "Язык настройки и обучения", systemLanguageHelp: "Определяет язык промпта, настройки, материалов в Notion, объяснений, обратной связи и занятий. Язык сайта на это не влияет.", languages: ["Только английский", "Русский для настройки и объяснений"],
    goal: "Цель обучения", goalLead: "Какой результат вам нужен.", goalHelp: "Выберите реальную ситуацию, в которой английский должен вам помочь.",
    goals: ["Уверенно общаться в повседневных ситуациях", "Самостоятельно справляться в поездках", "Понимать фильмы, видео и подкасты", "Читать книги, статьи и сайты", "Писать понятные сообщения и письма", "Подготовиться к экзамену по английскому", "Улучшать и поддерживать общий английский", "Другая цель"],
    describe: "Опишите свою цель", placeholder: "Например: понимать экскурсии в музеях и задавать подробные вопросы", customNote: "Опишите конкретную ситуацию или результат. Формулировка попадёт в промпт без изменений.", customEnglishNote: "Чтобы весь промпт остался английским, напишите кастомную цель по-английски.", customEnglishError: "Напишите цель по-английски",
    priority: "Приоритетные навыки", priorityLead: "Что практиковать чаще.", priorityHelp: "Выберите до трёх навыков для ближайших занятий. Остальные система продолжит поддерживать.",
    focuses: ["Беглость речи", "Разговорные навыки", "Понимание на слух", "Произношение", "Грамматическая точность", "Активный словарь", "Понимание прочитанного", "Письмо", "Повседневные выражения", "Уверенность и паузы"],
    selected: "выбрано", session: "Обычная длительность", min: "мин", frequency: "Занятий в неделю", format: "Формат практики", formats: ["В первую очередь голосом", "Голосом и текстом", "В первую очередь текстом"], feedback: "Стиль обратной связи", feedbacks: ["Мягкий — одно главное исправление", "Сбалансированный — одно обязательное и одно дополнительное", "Прямой — кратко и явно"],
    prompt: "УСТАНОВОЧНЫЙ MASTER PROMPT", for: "ДЛЯ", addGoal: "Добавьте цель", copied: "Скопировано", copy: "Скопировать промпт", local: "Создано на этом устройстве", chars: "символов",
  },
} as const;

export function Configurator({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const [input, setInput] = useState<ConfigInput>({
    platform: "chatgpt",
    systemLanguage: locale,
    level: "B1",
    goal: "conversation",
    customGoal: "",
    focuses: ["speaking", "conversation"],
    duration: 15,
    frequency: 3,
    format: "mixed",
    feedback: "balanced",
  });
  const [copied, setCopied] = useState(false);
  const focusLimitReached = input.focuses.length >= 3;
  const customGoalMissing = input.goal === "custom" && !input.customGoal.trim();
  const customGoalIsNotEnglish = input.goal === "custom" && input.systemLanguage === "en" && /[А-Яа-яЁё]/.test(input.customGoal);
  const prompt = useMemo(() => generateBootstrapPrompt({
    ...input,
    customGoal: input.systemLanguage === "en" && /[А-Яа-яЁё]/.test(input.customGoal) ? "" : input.customGoal,
    locale: input.systemLanguage,
  }), [input]);

  function toggleFocus(value: string) {
    setInput((current) => ({
      ...current,
      focuses: current.focuses.includes(value)
        ? current.focuses.filter((item) => item !== value)
        : current.focuses.length < 3 ? [...current.focuses, value] : current.focuses,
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
          <legend>{t.paste}</legend>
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

        <fieldset className="field">
          <legend>{t.systemLanguage}</legend>
          <p className="field-explanation">{t.systemLanguageHelp}</p>
          <div className="choice-stack">
            {(["en", "ru"] as const).map((systemLanguage, index) => (
              <label className={input.systemLanguage === systemLanguage ? "choice active" : "choice"} key={systemLanguage}>
                <input
                  type="radio"
                  name="system-language"
                  checked={input.systemLanguage === systemLanguage}
                  onChange={() => setInput((current) => ({ ...current, systemLanguage }))}
                />
                <span>{t.languages[index]}</span><i />
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="level">{t.level}</label>
          <select id="level" value={input.level} onChange={(event) => setInput((current) => ({...current, level: event.target.value}))}>
            <option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option><option value="Not sure">{t.unsure}</option>
          </select>
          <small>{t.levelNote}</small>
        </div>

        <fieldset className="field">
          <legend>{t.goal}</legend>
          <p className="field-explanation"><b>{t.goalLead}</b> {t.goalHelp}</p>
          <div className="choice-stack">
            {goalKeys.map((value, index) => (
              <label className={input.goal === value ? "choice active" : "choice"} key={value}>
                <input type="radio" name="goal" checked={input.goal === value} onChange={() => setInput((current) => ({...current, goal: value}))} />
                <span>{t.goals[index]}</span><i />
              </label>
            ))}
          </div>
          {input.goal === "custom" && (
            <div className="custom-goal">
              <label htmlFor="custom-goal">{t.describe}</label>
              <textarea
                id="custom-goal"
                value={input.customGoal}
                maxLength={240}
                placeholder={t.placeholder}
                onChange={(event) => setInput((current) => ({...current, customGoal: event.target.value}))}
              />
              <small>{input.systemLanguage === "en" ? t.customEnglishNote : t.customNote}</small>
            </div>
          )}
        </fieldset>

        <fieldset className="field">
          <legend>{t.priority}</legend>
          <p className="field-explanation"><b>{t.priorityLead}</b> {t.priorityHelp}</p>
          <div className="chip-list">
            {focusKeys.map((focus, index) => (
              <label className={input.focuses.includes(focus) ? "chip active" : focusLimitReached ? "chip disabled" : "chip"} key={focus}>
                <input
                  type="checkbox"
                  checked={input.focuses.includes(focus)}
                  disabled={focusLimitReached && !input.focuses.includes(focus)}
                  onChange={() => toggleFocus(focus)}
                />{t.focuses[index]}
              </label>
            ))}
          </div>
          <div className="selection-count">{input.focuses.length}/3 {t.selected}</div>
        </fieldset>

        <div className="field range-field">
          <div><label htmlFor="duration">{t.session}</label><output>{input.duration} {t.min}</output></div>
          <input id="duration" type="range" min="5" max="30" step="5" value={input.duration} onChange={(event) => setInput((current) => ({...current, duration: Number(event.target.value)}))} />
        </div>

        <div className="field range-field">
          <div><label htmlFor="frequency">{t.frequency}</label><output>{input.frequency}</output></div>
          <input id="frequency" type="range" min="1" max="7" step="1" value={input.frequency} onChange={(event) => setInput((current) => ({...current, frequency: Number(event.target.value)}))} />
        </div>

        <div className="field">
          <label htmlFor="format">{t.format}</label>
          <select id="format" value={input.format} onChange={(event) => setInput((current) => ({...current, format: event.target.value as ConfigInput["format"]}))}>
            <option value="voice">{t.formats[0]}</option>
            <option value="mixed">{t.formats[1]}</option>
            <option value="text">{t.formats[2]}</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="feedback">{t.feedback}</label>
          <select id="feedback" value={input.feedback} onChange={(event) => setInput((current) => ({...current, feedback: event.target.value}))}>
            <option value="gentle">{t.feedbacks[0]}</option>
            <option value="balanced">{t.feedbacks[1]}</option>
            <option value="direct">{t.feedbacks[2]}</option>
          </select>
        </div>
      </form>

      <div className="config-output">
        <div className="output-head">
          <div className="output-label"><span>{t.prompt}</span><small>{t.for} {input.platform === "chatgpt" ? "CHATGPT" : "CLAUDE"}</small></div>
          <button className="copy-button" type="button" onClick={copy} disabled={customGoalMissing || customGoalIsNotEnglish} aria-live="polite">
            {customGoalMissing ? t.addGoal : customGoalIsNotEnglish ? t.customEnglishError : copied ? t.copied : t.copy}
          </button>
        </div>
        <pre tabIndex={0}>{prompt}</pre>
        <div className="output-foot"><span><i /> {t.local}</span><span>{prompt.length.toLocaleString(locale)} {t.chars}</span></div>
      </div>
    </div>
  );
}
