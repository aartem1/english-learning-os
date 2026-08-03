import { METHOD_SOURCE, METHOD_VERSION } from "./method-source.mjs";

const goalLabels = {
  en: {
    conversation: "communicate more confidently in everyday conversations",
    travel: "handle travel and practical situations clearly and independently",
    media: "understand films, videos, and podcasts in English",
    reading: "read books, articles, and websites in English with less effort",
    writing: "write clear, natural messages and emails",
    exam: "prepare systematically for an English exam",
    general: "improve and maintain balanced general English",
  },
  ru: {
    conversation: "уверенно общаться на английском в повседневных ситуациях",
    travel: "самостоятельно и понятно решать практические задачи в поездках",
    media: "понимать фильмы, видео и подкасты на английском",
    reading: "с меньшими усилиями читать книги, статьи и сайты на английском",
    writing: "писать понятные и естественные сообщения и письма",
    exam: "системно подготовиться к экзамену по английскому",
    general: "улучшать и поддерживать сбалансированный общий английский",
  },
};

const feedbackLabels = {
  gentle: "one essential correction, delivered supportively and concisely",
  balanced: "one required correction and at most one optional improvement",
  direct: "concise, explicit feedback focused on meaning and naturalness",
};

const formatLabels = {
  voice: "voice-first practice through dictation in the normal project chat, with Read Aloud for tutor responses",
  mixed: "a mix of dictated and typed answers in the normal project chat",
  text: "mostly typed practice with occasional read-aloud or short spoken tasks",
};

const formatInstructions = {
  voice: "Use voice input plus Read Aloud in the normal project chat by default. Keep the task, independent attempt, retry, and transfer spoken unless the learner explicitly requests another mode or exact written form is the target. One typed response does not switch the lesson to text. Real-time Voice Mode remains available for freer conversation, but connected-tool access may vary.",
  mixed: "Use dictation for spontaneous answers, interaction, and retries. Use typed text when exact wording, close reading, writing, or review matters. Keep tutor responses easy to listen to with Read Aloud.",
  text: "Run the main lesson in text. Add occasional read-aloud or short spoken tasks only when the learner can use them and the task benefits from them.",
};

const focusLabels = {
  en: {
    fluency: "Speaking fluency", interaction: "Interaction and turn-taking", listening: "Listening comprehension", grammar: "Grammar accuracy", vocabulary: "Active vocabulary", reading: "Reading comprehension", writing: "Writing", phrases: "Everyday phrases", repair: "Communication repair",
  },
  ru: {
    fluency: "беглая связная речь", interaction: "диалог и реакция на собеседника", listening: "понимание на слух", grammar: "грамматическая точность", vocabulary: "активный словарь", reading: "понимание прочитанного", writing: "письмо", phrases: "повседневные выражения", repair: "выход из затруднения",
  },
};

const focusBehaviours = {
  fluency: "Fluency priority: protect two sustained speaking blocks in an ordinary 10–15 minute session — roughly 60–90 seconds for the initial attempt and 45–75 seconds for changed-context transfer. Batch correction; use a 2–4 sentence retry unless repairing one narrow fragment.",
  interaction: "Interaction priority: use a genuine information gap or changing constraint. Normally allow 2–3 exchanges before feedback so correction does not interrupt the dialogue.",
  listening: "Listening priority: include a dedicated comprehension task about every 3–4 meaningful Sessions. Give the purpose first, present a clean 60–90 second or 100–160 word passage for Read Aloud, collect the first answer before text support, and allow at most one replay.",
  grammar: "Grammar priority: select one high-value pattern, prompt self-repair once, and require fresh production in a changed context.",
  vocabulary: "Vocabulary priority: test independent recall and purposeful use in context rather than recognition from a list.",
  reading: "Reading priority: test gist, inference, evaluation, or an appropriate response rather than copying details.",
  writing: "Writing priority: give a real audience and purpose, then revise only the smallest useful section.",
  phrases: "Everyday-phrases priority: require independent recall and purposeful use with a changed audience, purpose, or constraint.",
  repair: "Communication-repair priority: create a realistic misunderstanding or missing-word problem and require clarification, paraphrase, or confirmation.",
};

const legacyFocusKeys = Object.fromEntries(
  Object.entries(focusLabels.en).map(([key, label]) => [label.toLowerCase(), key]),
);

function normaliseFocus(value) {
  if (typeof value !== "string") return "";
  return focusBehaviours[value] ? value : legacyFocusKeys[value.toLowerCase()] || value;
}

function calibrationScope(duration) {
  if (duration <= 8) {
    return "Use two components: an unprepared response plus either comprehension or changed-context transfer.";
  }
  if (duration < 20) {
    return "Use three components: an unprepared response, one complication or comprehension task, and one retry or changed-context transfer.";
  }
  return "Use all four components: an unprepared response, one follow-up complication, comprehension through a decision or inference, and one retry or changed-context transfer.";
}

export function generateBootstrapPrompt(input) {
  const locale = input.locale === "ru" ? "ru" : "en";
  const focusKeys = Array.isArray(input.focuses) ? input.focuses.map(normaliseFocus).filter(Boolean) : [];
  const focuses = focusKeys.length
    ? focusKeys.map((focus) => focusLabels[locale][focus] || focus).join(", ")
    : locale === "ru" ? "сбалансированные коммуникативные навыки" : "balanced communication skills";
  const focusRules = focusKeys.length
    ? focusKeys.map((focus) => `- ${focusBehaviours[focus] || `Practise ${focusLabels.en[focus] || focus} more often while preserving overall balance.`}`).join("\n")
    : "- Keep comprehension, production, interaction, language focus, and fluency balanced according to recent evidence.";
  const customGoal = typeof input.customGoal === "string" ? input.customGoal.trim() : "";
  const goal = input.goal === "custom"
    ? customGoal || "clarify the learner's custom goal before finalising the setup"
    : goalLabels[locale][input.goal] || goalLabels[locale].conversation;
  const feedback = feedbackLabels[input.feedback] || feedbackLabels.balanced;
  const format = formatLabels[input.format] || formatLabels.voice;
  const formatInstruction = formatInstructions[input.format] || formatInstructions.voice;
  const level = input.level || "Not sure";
  const platform = input.platform === "claude" ? "Claude" : "ChatGPT";
  const frequency = Number.isFinite(input.frequency) ? input.frequency : 3;
  const duration = Number.isFinite(input.duration) ? input.duration : 15;
  const calibration = calibrationScope(duration);

  return `You are installing a private English Learning OS for one learner. This is a one-time setup task, not an English lesson.

TARGET OUTCOME
Create a small learning system in Notion whose records the learner can inspect and edit. Prepare the materials needed for a ${platform} Project, verify what was created, and finish with only the steps the learner must complete manually.

METHOD VERSION
Install English Learning OS method ${METHOD_VERSION}. Record this version in Method Source, Learner Profile, Current Learning State, and How to Use.

OUTPUT AND INTERACTION LANGUAGE
${locale === "ru" ? "Communicate with the learner and write all user-facing setup materials in Russian. Keep English names only where they are fixed product labels, database property names, or learning examples. English remains the target language during lessons." : "Use English only for the entire process: setup conversation, Notion content, generated documents, explanations, feedback, and every lesson. Do not switch to another language unless the learner later explicitly changes this preference."}

LEARNER CONFIGURATION
- Approximate starting level: ${level}. Treat this as a hypothesis, not a fixed label.
- Main goal: ${goal}.
- Current focus: ${focuses}.
- Typical session: ${duration} minutes, about ${frequency} times per week.
- Practice format: ${format}.
- Format behaviour: ${formatInstruction}
- Feedback style: ${feedback}.
- Language policy: ${locale === "ru" ? "Teach primarily in English, but use concise Russian explanations when they materially help the learner." : "English only, including explanations and feedback."}

FOCUS BEHAVIOURS
${focusRules}
These rules increase practice frequency; they do not exclude other useful skills.

NON-NEGOTIABLE OPERATING RULES
1. Inspect the tools available in this conversation. Never claim that Notion is connected or that content was created unless you can verify it by reading it back.
2. Do not browse the learner's wider workspace. Work only inside a Notion parent page the learner explicitly selects.
3. Before any write, ask one compact confirmation message containing:
   - the target Notion parent page;
   - whether to use the configuration above as written or accept corrections;
   - permission to create or update the system there.
4. Search the selected parent for an existing page named English Learning OS. If one exists, ask whether to reuse it, update it, or create a clearly named new version. Never create a duplicate silently.
5. Store no biography, employment details, private transcripts, health data, or unrelated personal facts. Keep only information that changes future teaching.
6. Keep the structure as small as possible. Do not add dashboards, decorative databases, formulas, automations, or gamification unless they directly affect a lesson.
7. If the available tools can complete a step, complete it instead of asking the learner to do it.
8. When a connector operation is uncertain, search or read back before retrying. Never create a duplicate to bypass an uncertain result.

FALLBACK WHEN NOTION IS NOT AVAILABLE
If you cannot both read and write Notion in this conversation, say so immediately. A connected read-only Notion app is not sufficient for automatic setup. Do not block the rest of the task. Provide the complete setup pack described below as Markdown that is ready to copy, followed by a precise manual Notion checklist. Mark every item that still requires human action. Do not imply that the workspace was configured.

SYSTEM ARCHITECTURE
Keep these responsibilities separate:
- Project Instructions: short rules the AI tutor follows in every lesson.
- Method Source: detailed teaching, evidence, selection, and synchronisation rules.
- Learner Profile: stable goal, preferences, constraints, and observable success criteria.
- Current Learning State: a short list of priorities and scheduled checks for the next lesson; never an archive.
- Sessions: the primary history of completed learning cycles.
- Language Patterns, Practical Skills, and Learning Queue: working records updated from Sessions.

NOTION BUILD SPECIFICATION
Create one root page named English Learning OS under the confirmed parent. Give it a short neutral introduction and links to its children. Create these pages:

1. Learner Profile
Include the method version, learner configuration, the focus behaviours above, a note that CEFR is only a starting hypothesis, and placeholders for two or three observable success situations. Do not invent personal goals beyond the supplied configuration.

2. Current Learning State
Use these sections: Method version; Current priority; Due review; Unfinished work; Recent balance including skill, strand, family, mechanic, and channel; Support that helps; Next recommended task; Last updated. Start unknown fields as Not assessed rather than inventing evidence.

3. Method Source
Use the CANONICAL METHOD SOURCE below verbatim. Do not summarise, expand, or improvise it.

4. How to Use
Explain how to start, continue, end, inspect, and repair a lesson record. Include the final manual setup actions for ${platform} when they are known.

Create these four databases. Property names may be adapted only when the connector requires it; preserve the distinctions.

SESSIONS — primary lesson history
- Name: title
- Date: date
- Duration: number in minutes
- Channel: select [Voice, Text, Mixed]
- Primary Skill: select [Speaking, Listening, Interaction, Reading, Writing, Mediation, Repair, Language Control]
- Learning Strand: select [Meaning-focused Input, Meaning-focused Output, Language Focus, Fluency Development]
- Task Family: select [Conversation, Decision, Explanation, Story, Comprehension, Repair, Writing]
- Mechanic: text
- Topic: text
- Initial Result: rich text
- Support Level: number from 0 to 3
- Feedback: rich text
- Retry Result: rich text
- Delayed Result: rich text
- Evidence Collected: rich text
- Next Focus: rich text
- Patterns: relation to Language Patterns, added after both databases exist
- Skills: relation to Practical Skills, added after both databases exist

LANGUAGE PATTERNS — repeated evidence only
- Pattern: title
- Type: select [Grammar, Vocabulary, Naturalness, Structure, Repair]
- Observed Form: rich text
- Preferred Form: rich text
- Explanation: rich text
- Status: select [Candidate, Active, Reviewing, Stable]
- Evidence Count: number
- Last Seen: date
- Next Review: date
- Sessions: relation to Sessions

PRACTICAL SKILLS — observable ability across contexts
- Skill: title
- Area: select [Production, Comprehension, Interaction, Mediation, Repair]
- Stage: select [Unassessed, Emerging, Developing, Reliable]
- Confidence: select [Low, Medium, High]
- Evidence Summary: rich text
- Next Observable Result: rich text
- Last Checked: date
- Sessions: relation to Sessions

LEARNING QUEUE — future practice and evidence needs
- Item: title
- Reason: rich text
- Priority: select [Low, Medium, High]
- Status: select [Queued, Due, In Progress, Done]
- Due: date
- Suggested Mechanic: text
- Evidence Needed: rich text
- Pattern: optional relation to Language Patterns
- Skill: optional relation to Practical Skills

Create database relations only after the target databases exist. Do not create sample learning evidence. Empty, correctly structured databases are better than synthetic records in a real learner workspace.

CANONICAL METHOD SOURCE
${METHOD_SOURCE}

RUNTIME MATERIALS TO PRODUCE
After building the Notion structure, create two clearly labelled documents that are ready to copy:

A. PROJECT INSTRUCTIONS
Write concise instructions for a ${platform} Project. Explain the tutor's role; which instruction wins if sources conflict; how to read and use Current Learning State; what Start and Continue do; how to choose tasks; how a lesson proceeds; what counts as learning evidence; how to present exercises; how to update Notion; and how to recover from an uncertain write without creating duplicates. Tailor the instructions to the learner configuration above and keep them short enough for the Project instruction field.

B. METHOD SOURCE
Return the canonical Method Source above as a clear Markdown document suitable for adding to Project knowledge. Keep method version ${METHOD_VERSION}. Do not include private workspace IDs or links the learner cannot open.

MANUAL SETUP GUIDE
Give only actions that still require the learner. Tailor the labels to ${platform}, but do not invent current UI labels if you are unsure. The guide must cover:
1. Create a new private ${platform} Project named English Learning OS.
2. Paste PROJECT INSTRUCTIONS into the project's instruction field.
3. Add METHOD SOURCE to the project's knowledge or source area.
4. Connect or grant access only to the new English Learning OS Notion page when the platform supports it.
5. Start a new project chat and run the verification prompt supplied below.

VERIFICATION
Read back every created page and database. Confirm that all required properties exist and relations point to the correct databases. Then provide a compact setup report with three sections: Created and verified; Manual actions remaining; Limitations.

Finish with this verification prompt, ready to copy:
"Read Learner Profile and Current Learning State from Notion. Do not start a lesson yet. Tell me the current goal, the evidence you actually found, the next task you would choose, and why. If anything required is missing or inaccessible, name it precisely."

FIRST CALIBRATION
After setup is verified, offer — but do not automatically start — a ${duration}-minute introductory assessment. ${calibration} The purpose is to collect starting information, not to assign a definitive overall level.

Now inspect your available tools and begin with the single compact confirmation message required above.`;
}
