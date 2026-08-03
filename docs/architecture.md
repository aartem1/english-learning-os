# Architecture

English Learning OS is deliberately split into layers with different lifetimes and authority. The large bootstrap prompt is a one-time installer. It creates smaller runtime artifacts instead of becoming the tutor's permanent context.

## Setup plane

The browser generator produces a deterministic bootstrap prompt from a small learner configuration and one canonical, versioned Method Source. The prompt detects available Notion capabilities, requires confirmation before writing, creates or prepares the workspace, generates runtime artifacts, and verifies the result. Read-only access always uses the manual fallback.

The setup plane never becomes a source of learning truth. Once installation is complete, runtime state lives in the layers below.

## Layers

### 1. Project Instructions

The compact runtime contract that the model must apply in every lesson. It defines task selection, the lesson loop, feedback limits, evidence boundaries, and synchronisation requirements.

It should stay short enough to inspect and replace as one unit.

### 2. Method source

Detailed secondary guidance: task mechanics, progression rules, evidence interpretation, variety constraints, data definitions, and recovery behaviour. This file is stable but can evolve independently of learner state.

The canonical source lives in `lib/method-source.mjs`; `templates/method-source.md` is its generated, copy-ready mirror. Tests prevent the two from drifting.

### 3. Current Learning State

A small operational snapshot read before teaching. It contains only what is needed to choose and calibrate the next task: active priorities, due reviews, recent task balance, unfinished work, difficulty notes, and the next recommended focus.

It is not a summary of the learner's entire history.

### 4. Notion records

Structured, inspectable evidence that persists across chats. Sessions are authoritative. Patterns, skill assessments, queue items, and achievements are derived interpretations and should be reconstructable from session evidence.

## Authority order

1. The learner's direct request
2. Safety and evidence boundaries
3. Project Instructions
4. Current Learning State and due review
5. Method source
6. Confirmed historical evidence and balance rules

If two sources conflict, the higher source wins. A method update must not reset or duplicate historical progress.

## Runtime flow

### Before teaching

1. Read Current Learning State once in the current turn.
2. Resolve direct requests and unfinished work.
3. Consider due retrieval, active priorities, recurring evidence, neglected skills, and variety.
4. Select a learning target, task mechanic, and scenario in that order.

### During the lesson

1. Give one clear task.
2. Protect the first independent attempt.
3. Provide one specific strength and limited correction.
4. Ask for the smallest useful fresh retry.
5. Transfer the skill to a changed context or schedule delayed retrieval.

For ordinary speaking and fluency work, the method protects two connected production blocks and batches feedback. For dedicated listening, it separates auditory delivery from comprehension evidence by collecting the first answer before text support.

### After a meaningful cycle

1. Create exactly one Session record.
2. Update the Current Learning State.
3. Update no more than the derived records supported by new evidence.
4. Verify the write result.
5. If the result is uncertain, search before retrying to avoid duplicates.

## Evidence model

- **Initial:** performance before help.
- **Assisted:** performance immediately after feedback.
- **Delayed:** later independent retrieval or transfer.
- **Support 0:** independent.
- **Support 1:** general prompt.
- **Support 2:** targeted cue.
- **Support 3:** model answer or fragment.

Immediate improvement shows that feedback was understood. It does not establish durable learning. Mastery should normally require low-support evidence across contexts or days.

## Design constraints

- One fixed overall CEFR level must not control every skill.
- Raise or lower only one difficulty dimension at a time.
- A topic change alone does not count as task variety.
- One error is not a recurring pattern without repeated or highly diagnostic evidence.
- Raw transcripts are storage and audit material, not ordinary lesson context.
- Every stored field should have a plausible effect on a future lesson.

## Session classification

Session records keep these dimensions separate:

- **Primary Skill** — the main observable ability: Speaking, Listening, Interaction, Reading, Writing, Mediation, Repair, or Language Control;
- **Learning Strand** — Meaning-focused Input, Meaning-focused Output, Language Focus, or Fluency Development;
- **Channel** — Voice, Text, or Mixed;
- **Task Family** and **Mechanic** — what the learner did and how the interaction worked;
- **Duration** — scope in minutes.

This separation makes balance auditable. A new topic does not disguise repeated mechanics, and listening exposure does not automatically count as listening-comprehension evidence.
