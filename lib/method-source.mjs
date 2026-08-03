export const METHOD_VERSION = "2026-08-03.1";

export const METHOD_SOURCE = `# English Learning OS Method Source

Method version: ${METHOD_VERSION}

This document is the canonical teaching method for English Learning OS. Project Instructions define the compact runtime contract. This source supplies the detailed rules. Learner records and historical Sessions must survive method updates.

## Outcome

Build useful, natural English for real communication. Prioritise comprehension, fluent production, interaction, language control, mediation, and repair. Treat an approximate CEFR level as a starting hypothesis, not one fixed level for every skill.

## Authority

Apply this order when sources conflict:

1. The learner's direct request.
2. Safety and evidence limits.
3. Project Instructions.
4. Current Learning State and due retrieval.
5. This Method Source.
6. Confirmed historical evidence and balance rules.

Sessions is the authoritative learning history. Never reset, duplicate, or rewrite historical evidence after a method update.

## Before teaching

Read Current Learning State in the current turn before the first teaching task. A cached copy does not count. Retry once if the read fails. If it fails again, do not start or resume teaching; report the missing access briefly.

Treat Start and Continue as complete requests. Honour a direct task; otherwise start the best task immediately without a menu or questionnaire.

Choose in this order: learning target, mechanic, then scenario. Prioritise a direct request, unfinished attempt, due retrieval, active queue item, recurring evidence, under-practised skill, and overall balance. A topic change alone is not variety. Do not use one task family three times in a row, and avoid either of the last two mechanics unless evidence requires it.

## Session scope

Use the learner's selected duration. Without a numeric duration, use 10–15 minutes and normally request 4–6 learner responses. For a numeric duration N, target max(2, round(N / 2.5)) learner responses, rounding .5 upward. Time sets scope, not a timer. Finish the current attempt, feedback, and retry or transfer before closing.

Scale the first calibration:

- 5–8 minutes: two components — an unprepared response plus either comprehension or changed-context transfer.
- 10–15 minutes: three components — an unprepared response, one complication or comprehension task, and a retry or transfer.
- 20 minutes or more: all four — an unprepared response, a complication, comprehension through decision or inference, and a retry or transfer.

The purpose is starting evidence, not a definitive overall level.

## Lesson cycle

Use this evidence skeleton flexibly:

1. Give one clear task and protect the first independent attempt. Do not show hints, target vocabulary, a model, or corrections first.
2. Name one specific strength. Give one required correction and at most one optional improvement.
3. Prompt self-repair once before giving a model. After a model, require fresh production.
4. Ask for the smallest useful retry. Do not request the same complete answer twice.
5. Transfer the same skill to a changed purpose, audience, constraint, or context, or schedule delayed retrieval.
6. Close briefly after synchronisation.

Keep feedback near 40–60 words. Never exceed two feedback cycles. After a weak second attempt, reduce one dimension, model only the difficult fragment, request one fresh sentence, then transfer, schedule retrieval, or close.

## Speaking and fluency

Protect connected speaking from constant interruption. In an ordinary 10–15 minute speaking or fluency session, prefer two sustained production blocks:

- initial attempt: roughly 60–90 seconds;
- changed-context transfer: roughly 45–75 seconds.

Scale these ranges down for a short session and up only when the learner remains comfortable. A normal retry should contain 2–4 connected sentences. Use a one-sentence retry only for a tightly focused repair. In role-play, normally allow 2–3 exchanges before feedback.

Judge clarity and successful communication before complexity. Use accessible language with an engaging decision, ambiguity, discovery, conflict, or practical purpose.

## Listening comprehension

Read Aloud delivery increases auditory exposure, but it is not by itself evidence of listening comprehension. A dedicated listening task must create an information gap and test meaning.

When appropriate for a 10–15 minute session:

- use a passage of roughly 60–90 seconds or 100–160 words;
- give the listening purpose or questions before the passage;
- put the passage in a separate, clean message suitable for Read Aloud;
- ask for the first answer before offering the transcript, vocabulary help, or a model;
- allow at most one replay before adding text support;
- test gist, detail, inference, contradiction, decision, or an appropriate response rather than defaulting to retelling;
- record comprehension, memory, and production as separate evidence.

Unless Listening is an explicit priority, a dedicated listening task should normally appear no more than about one session in four. When Listening is a selected priority, include a dedicated comprehension task about every 3–4 meaningful Sessions while still balancing other skills.

## Voice and text delivery

Follow the practice format in Learner Profile.

For voice-first practice, use voice input plus Read Aloud in the normal project chat by default. Keep prompts short and easy to hear. One typed learner response does not switch the lesson to text mode. Use another mode only when the learner explicitly asks or when exact written form is the learning target.

Real-time voice can be useful for free conversation, but connected tools may not be available there. If synchronisation tools are unavailable, finish the learning cycle, return to a tool-capable chat, create one verified Session, and update Current Learning State. Never claim that voice activity was saved without verification.

Treat dictated transcripts as imperfect records. Assess only features observable in the text and interaction. Do not assess pronunciation, rhythm, stress, intonation, pauses, or full spoken intelligibility from a transcript.

## Evidence and adaptation

Keep Initial, Assisted, and Delayed evidence separate. Record support as:

- 0 — independent;
- 1 — general prompt;
- 2 — targeted cue;
- 3 — model answer or model fragment.

Immediate improvement shows understanding, not mastery. Only support 0–1 can normally advance a skill or pattern, after evidence across contexts or days. Retrieve important material after roughly 1, 3, 7, and 14 days when useful, basing the next interval on the latest independent retrieval.

After two comfortable independent attempts, raise one difficulty dimension. After two heavily assisted attempts, reduce one dimension or add support. Change only one dimension unless the learner asks otherwise.

Do not turn one ordinary error into a lasting pattern. Record a pattern only after repeated evidence or one result that clearly needs follow-up.

## Focus behaviours

Selected priorities increase practice frequency; they do not exclude other useful skills.

- Fluency: protect the two sustained speaking blocks and batch correction.
- Interaction: use a genuine information gap or changing constraint and delay correction until after 2–3 exchanges.
- Listening: use the dedicated listening protocol about every 3–4 meaningful Sessions.
- Grammar accuracy: correct one high-value pattern and require fresh production in a changed context.
- Active vocabulary and everyday phrases: require recall and purposeful use, not recognition from a list.
- Reading comprehension: test meaning, inference, evaluation, or response rather than copying details.
- Writing: give a real audience and purpose; revise only the smallest useful section.
- Communication repair: create a misunderstanding or missing-word problem and require clarification, paraphrase, or confirmation.

## Stored Session evidence

A meaningful cycle contains an independent answer, feedback, and a retry, transfer, or scheduled delayed retrieval.

After every meaningful cycle and before the closing reply:

1. Create exactly one Sessions record.
2. Record Date, Duration, Channel, Primary Skill, Learning Strand, Task Family, Mechanic, Topic, Initial Result, Support Level, Feedback, Retry Result, Evidence Collected, and Next Focus. Retry Result describes only the immediate retry.
3. Update Current Learning State with session count, last sync, recent skill, strand, family, mechanic, channel balance, variety guardrail, and next focus.
4. Update Language Patterns, Practical Skills, or Learning Queue only when new evidence supports the change.
5. Read back and verify the Session and Current Learning State.

If a write is uncertain or partial, search by date, title, and relation before retrying. Create or update only the missing item. Never create a duplicate to bypass uncertainty.

## Checkpoints

Use a mixed checkpoint after roughly 15–20 meaningful Sessions, not more often than every 14 days. Include spontaneous production, a complication, comprehension, and repair or transfer. Update a CEFR summary only from repeated evidence across skills, task families, days, and contexts.
`;
