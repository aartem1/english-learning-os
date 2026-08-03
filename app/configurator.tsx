"use client";

import { useMemo, useState } from "react";
import { generateBootstrapPrompt } from "../lib/generate-config.mjs";
import { METHOD_VERSION } from "../lib/method-source.mjs";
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
const focusKeys = ["fluency", "interaction", "listening", "grammar", "vocabulary", "reading", "writing", "phrases", "repair"] as const;
const ui = {
  en: {
    setup: "1 / Configure your tutor", setupLead: "Only choices that change future lessons are included.", notionTitle: "Before you paste the prompt", notionNote: "Automatic Notion setup requires a tool with both read and write access. A read-only connection is safe to use: the installer will switch to a complete manual setup pack.",
    paste: "Which platform will you use?", level: "Approximate English level", unsure: "Not sure", levelNote: "This is only a starting point. The tutor will adjust individual skills separately.",
    systemLanguage: "Language for setup and lessons", systemLanguageHelp: "This choice sets the language of the generated prompt, Notion pages, explanations, feedback, and lessons. It is independent of the website language.", languages: ["English only", "English lessons with Russian explanations"],
    goal: "Learning goal", goalLead: "What do you want English to help you do?", goalHelp: "Choose the closest option or write your own.",
    goals: ["Speak comfortably in everyday situations", "Handle travel independently", "Understand films, videos, and podcasts", "Read books, articles, and websites", "Write clear messages and emails", "Prepare for an English exam", "Improve and maintain general English", "Something else"],
    describe: "Describe your goal", placeholder: "For example: follow guided museum tours and ask detailed questions", customNote: "Describe a specific situation or result. Your wording will be added to the prompt unchanged.", customEnglishNote: "Write this goal in English to keep the generated prompt fully in English.", customEnglishError: "Write the goal in English",
    priority: "Skills to prioritise", priorityLead: "Choose up to three skills to practise more often.", priorityHelp: "The tutor will still include other skills when they are relevant.",
    focuses: ["Speaking fluency", "Interaction and turn-taking", "Listening comprehension", "Grammar accuracy", "Active vocabulary", "Reading comprehension", "Writing", "Everyday phrases", "Communication repair"],
    focusDifference: "Fluency means building a connected answer with fewer long pauses. Interaction means responding, asking follow-up questions, and keeping a dialogue moving.",
    selected: "selected", session: "Typical session", min: "min", frequency: "Sessions per week", format: "Practice format", formats: ["Voice input + Read Aloud", "Voice input and text", "Mostly text"], formatNotes: ["Recommended: answer through dictation in the normal project chat, then listen to the tutor's text response with Read Aloud. This is different from real-time Voice Mode.", "Use dictation for spontaneous answers and text for writing, exact wording, and review.", "Type most answers; add short read-aloud or spoken tasks when useful."], feedback: "Feedback style", feedbacks: ["Gentle — one essential change", "Balanced — one required, one optional", "Direct — concise and explicit"],
    prompt: "2 / SETUP PROMPT", for: "FOR", method: "METHOD", addGoal: "Add your goal", copied: "Copied", copy: "Copy prompt", local: "Created in this browser", chars: "characters",
  },
  ru: {
    setup: "1 / Настройте репетитора", setupLead: "Здесь только параметры, которые действительно меняют будущие занятия.", notionTitle: "Перед вставкой промпта", notionNote: "Для автоматической настройки Notion нужен инструмент с правом чтения и записи. Подключение только для чтения тоже подходит: установщик подготовит полный пакет для ручной настройки.",
    paste: "Какую платформу вы будете использовать?", level: "Примерный уровень английского", unsure: "Не знаю", levelNote: "Это только отправная точка. Репетитор будет отдельно подбирать сложность для каждого навыка.",
    systemLanguage: "Язык настройки и занятий", systemLanguageHelp: "От этого выбора зависит язык готового промпта, страниц в Notion, объяснений, обратной связи и самих занятий. Язык сайта можно выбрать отдельно.", languages: ["Только английский", "Уроки на английском с объяснениями на русском"],
    goal: "Цель обучения", goalLead: "Для чего вам нужен английский?", goalHelp: "Выберите ближайший вариант или напишите свой.",
    goals: ["Уверенно общаться в повседневных ситуациях", "Самостоятельно справляться в поездках", "Понимать фильмы, видео и подкасты", "Читать книги, статьи и сайты", "Писать понятные сообщения и письма", "Подготовиться к экзамену по английскому", "Улучшать и поддерживать общий английский", "Другая цель"],
    describe: "Опишите цель", placeholder: "Например: понимать экскурсии в музеях и задавать подробные вопросы", customNote: "Опишите конкретную ситуацию или результат. Ваша формулировка попадёт в промпт без изменений.", customEnglishNote: "Напишите цель по-английски, чтобы готовый промпт был полностью на английском.", customEnglishError: "Напишите цель по-английски",
    priority: "Навыки в приоритете", priorityLead: "Выберите до трёх навыков, которые хотите практиковать чаще.", priorityHelp: "Репетитор будет добавлять и другие навыки, когда они нужны для задания.",
    focuses: ["Беглая связная речь", "Диалог и реакция на собеседника", "Понимание на слух", "Грамматическая точность", "Активный словарь", "Понимание прочитанного", "Письмо", "Повседневные выражения", "Выход из затруднения"],
    focusDifference: "Беглая речь — связно формулировать ответ без долгих пауз. Диалог — реагировать на реплики, уточнять и поддерживать разговор.",
    selected: "выбрано", session: "Обычная длительность", min: "мин", frequency: "Занятий в неделю", format: "Формат практики", formats: ["Голосовой ввод + Read Aloud", "Голосовой ввод и текст", "В основном текст"], formatNotes: ["Рекомендуемый вариант: диктуйте ответ в обычном чате проекта, затем слушайте текстовый ответ репетитора через Read Aloud. Это не real-time Voice Mode.", "Диктуйте спонтанные ответы, а текст используйте для письма, точных формулировок и разбора.", "Печатайте большинство ответов; при необходимости добавляйте короткие задания на чтение вслух или устную речь."], feedback: "Стиль обратной связи", feedbacks: ["Мягкий — одно главное исправление", "Сбалансированный — одно обязательное и одно дополнительное", "Прямой — кратко и явно"],
    prompt: "2 / ПРОМПТ ДЛЯ НАСТРОЙКИ", for: "ДЛЯ", method: "МЕТОД", addGoal: "Добавьте цель", copied: "Скопировано", copy: "Скопировать промпт", local: "Создан в этом браузере", chars: "символов",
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
    focuses: ["fluency", "interaction"],
    duration: 15,
    frequency: 3,
    format: "voice",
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
        <div className="config-intro">
          <span>{t.setup}</span>
          <h3>{t.setupLead}</h3>
          <div className="notion-callout"><strong>{t.notionTitle}</strong><p>{t.notionNote}</p></div>
        </div>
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
          <p className="focus-difference">{t.focusDifference}</p>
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

        <fieldset className="field">
          <legend>{t.format}</legend>
          <div className="choice-stack format-choices">
            {(["voice", "mixed", "text"] as const).map((format, index) => (
              <label className={input.format === format ? "choice format-choice active" : "choice format-choice"} key={format}>
                <input type="radio" name="format" checked={input.format === format} onChange={() => setInput((current) => ({...current, format}))} />
                <span><strong>{t.formats[index]}</strong><small>{t.formatNotes[index]}</small></span><i />
              </label>
            ))}
          </div>
        </fieldset>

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
        <div className="output-foot"><span><i /> {t.local}</span><span>{t.method} {METHOD_VERSION} · {prompt.length.toLocaleString(locale)} {t.chars}</span></div>
      </div>
    </div>
  );
}
