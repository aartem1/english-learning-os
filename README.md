# English Learning OS

An open-source reference system for building a personalised AI English tutor with ChatGPT Projects and Notion.

**Live site:** [english-learning-os.artem-altuhov.chatgpt.site](https://english-learning-os.artem-altuhov.chatgpt.site)

The core idea is simple: protect the learner's first attempt, keep assisted performance separate from independent performance, and store only the evidence that can improve a future lesson.

## What this repository contains

- a public case-study website and local configuration generator;
- generic ChatGPT Project Instructions;
- an evidence-aware lesson method;
- a minimal Notion data model;
- Learner Profile and Current Learning State templates;
- a fully synthetic example with no real learner data;
- setup, architecture, privacy, and maintenance guidance.

## Why it exists

A useful chat is not automatically a learning system. Across conversations, an AI tutor can lose state, mistake an immediate corrected answer for mastery, repeat successful exercise formats, and accumulate notes that never affect the next lesson.

English Learning OS addresses those failure modes by separating:

1. **Project Instructions** — short always-on runtime rules;
2. **Method source** — detailed teaching and evidence mechanics;
3. **Current Learning State** — a compact operational snapshot;
4. **Notion databases** — inspectable history and learning evidence.

The reference lesson loop is:

`independent attempt → limited feedback → fresh retry → changed-context transfer → delayed retrieval`

## Start here

1. Read the [setup guide](docs/setup-guide.md).
2. Copy and adapt [Project Instructions](templates/project-instructions.md).
3. Create the [Learner Profile](templates/learner-profile.md) and [Current Learning State](templates/current-learning-state.md).
4. Build the minimal [Notion schema](templates/notion-schema.md).
5. Use the [synthetic example](examples/synthetic-learner.md) to understand the intended level of detail.

For design rationale and system boundaries, see [architecture](docs/architecture.md) and [privacy](docs/privacy.md).

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm test
```

## Scope and limitations

This is an engineering reference implementation, not evidence that the method is pedagogically superior. A model working from transcripts cannot reliably assess pronunciation, rhythm, stress, intonation, or full spoken intelligibility. Models can also create incorrect feedback or records; the external state should remain visible and editable.

No personal learner records, private Notion links, real transcripts, workplace information, or proprietary materials are included.

## License

[MIT](LICENSE)
