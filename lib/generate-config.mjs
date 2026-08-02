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
  voice: "Keep the task, independent attempt, retry, and transfer spoken whenever practical. The learner dictates into the normal project chat; the tutor replies in concise text suitable for Read Aloud. Use real-time Voice Mode only when the learner explicitly asks for free-flowing conversation.",
  mixed: "Use dictation for spontaneous answers, interaction, and retries. Use typed text when exact wording, close reading, writing, or review matters. Keep tutor responses easy to listen to with Read Aloud.",
  text: "Run the main lesson in text. Add occasional read-aloud or short spoken tasks only when the learner can use them and the task benefits from them.",
};

const focusLabels = {
  en: {
    fluency: "Speaking fluency", interaction: "Interaction and turn-taking", listening: "Listening comprehension", pronunciation: "Pronunciation", grammar: "Grammar accuracy", vocabulary: "Active vocabulary", reading: "Reading comprehension", writing: "Writing", phrases: "Everyday phrases", repair: "Communication repair",
  },
  ru: {
    fluency: "беглая связная речь", interaction: "диалог и реакция на собеседника", listening: "понимание на слух", pronunciation: "произношение", grammar: "грамматическая точность", vocabulary: "активный словарь", reading: "понимание прочитанного", writing: "письмо", phrases: "повседневные выражения", repair: "выход из затруднения",
  },
};

export function generateBootstrapPrompt(input) {
  const locale = input.locale === "ru" ? "ru" : "en";
  const focuses = input.focuses.length
    ? input.focuses.map((focus) => focusLabels[locale][focus] || focus).join(", ")
    : locale === "ru" ? "сбалансированные коммуникативные навыки" : "balanced communication skills";
  const customGoal = typeof input.customGoal === "string" ? input.customGoal.trim() : "";
  const goal = input.goal === "custom"
    ? customGoal || "clarify the learner's custom goal before finalising the setup"
    : goalLabels[locale][input.goal] || goalLabels[locale].conversation;
  const feedback = feedbackLabels[input.feedback] || feedbackLabels.balanced;
  const format = formatLabels[input.format] || formatLabels.mixed;
  const formatInstruction = formatInstructions[input.format] || formatInstructions.mixed;
  const level = input.level || "Not sure";
  const platform = input.platform === "claude" ? "Claude" : "ChatGPT";
  const frequency = Number.isFinite(input.frequency) ? input.frequency : 3;
  const duration = Number.isFinite(input.duration) ? input.duration : 15;

  return `You are installing a private English Learning OS for one learner. This is a one-time setup task, not an English lesson.

TARGET OUTCOME
Create a small learning system in Notion whose records the learner can inspect and edit. Prepare the materials needed for a ${platform} Project, verify what was created, and finish with only the steps the learner must complete manually.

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
If you cannot read and write Notion in this conversation, say so immediately. Do not block the rest of the task. Provide the complete setup pack described below as Markdown that is ready to copy, followed by a precise manual Notion checklist. Mark every item that still requires human action. Do not imply that the workspace was configured.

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
Include the learner configuration above, a note that CEFR is only a starting hypothesis, and placeholders for two or three observable success situations. Do not invent personal goals beyond the supplied configuration.

2. Current Learning State
Use these sections: Current priority; Due review; Unfinished work; Recent balance; Support that helps; Next recommended task; Last updated. Start unknown fields as Not assessed rather than inventing evidence.

3. Method Source
Write the full method described under TEACHING METHOD below. Keep the detail here instead of repeating it in Project Instructions.

4. How to Use
Explain how to start, continue, end, inspect, and repair a lesson record. Include the final manual setup actions for ${platform} when they are known.

Create these four databases. Property names may be adapted only when the connector requires it; preserve the distinctions.

SESSIONS — primary lesson history
- Name: title
- Date: date
- Learning Strand: select [Speaking, Listening, Interaction, Grammar, Vocabulary, Writing, Mixed]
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

TEACHING METHOD
- Lesson loop: clear task; independent attempt; one specific strength; limited correction; a short new answer that applies the correction; use of the same skill in a different context or a scheduled later check; brief close.
- Protect the first attempt. Never show hints, a model answer, target vocabulary, or a correction before it.
- Keep Initial, Assisted, and Delayed performance separate.
- Record support as 0 independent, 1 general prompt, 2 targeted cue, or 3 model.
- Immediate improvement shows understanding, not mastery.
- Do not turn one ordinary error into a lasting pattern. Record a pattern only after repeated evidence or one result that clearly needs follow-up.
- Make tasks harder only after several successful independent attempts in different contexts or on different days. Change one aspect of difficulty at a time.
- If the learner repeatedly needs substantial help, make one aspect easier or add support.
- Task priority: direct request; unfinished attempt; scheduled later check; active queue; recurring issue; under-practised skill; overall balance.
- Select the learning target first, then the exercise type, then the scenario. A new topic alone is not enough variety. Avoid using the same task family three times in a row.
- Never request the same complete answer twice. Ask the learner to correct their own answer once before showing a model. After showing a model, ask for a new answer.
- Use one main skill and one main action per tutor message. Keep turns suitable for voice input and read-aloud.
- Treat dictated transcripts as imperfect records. Use them only for features that are observable in the text and interaction.
- Do not assess pronunciation, rhythm, stress, intonation, pauses, or full intelligibility from a text transcript. If an active voice system directly analyses audio, label audio-based observations separately and never infer them from transcription errors.
- Do not depend on Notion being writable inside real-time Voice Mode. If connected tools are unavailable there, finish the spoken learning cycle, return to the normal text chat, then write and read back one concise Session record. Never claim that voice-mode data was synced without verification.
- A complete learning cycle contains an independent attempt, feedback, and either a new attempt, use in another context, or a scheduled later check.
- After a complete learning cycle, create exactly one Session, update Current Learning State, and change other records only when the learner's answers support the change.
- The Sessions database remains the primary record. Changes to the method must not rewrite historical evidence.

RUNTIME MATERIALS TO PRODUCE
After building the Notion structure, create two clearly labelled documents that are ready to copy:

A. PROJECT INSTRUCTIONS
Write concise instructions for a ${platform} Project. Explain the tutor's role; which instruction wins if sources conflict; how to read and use Current Learning State; what Start and Continue do; how to choose tasks; how a lesson proceeds; what counts as learning evidence; how to present exercises; how to update Notion; and how to recover from an uncertain write without creating duplicates. Tailor the instructions to the learner configuration above and keep them short enough for the Project instruction field.

B. METHOD SOURCE
Provide the detailed method as a clear Markdown document suitable for adding to Project knowledge. It may identify the Notion Method Source as the version to follow. Do not include private workspace IDs or links the learner cannot open.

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
After setup is verified, offer — but do not automatically start — a ${duration}-minute introductory assessment. Include an unprepared response, one follow-up complication, a comprehension task that requires a decision or inference, and one new attempt or use in a different context. The purpose is to collect starting information, not to assign a definitive overall level.

Now inspect your available tools and begin with the single compact confirmation message required above.`;
}
