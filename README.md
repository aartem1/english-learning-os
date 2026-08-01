# English Learning OS

An open-source system for creating a personalised AI English tutor with persistent, inspectable learning state in Notion.

**Live site:** [english-learning-os-ochre.vercel.app](https://english-learning-os-ochre.vercel.app)

The website generates one self-contained bootstrap prompt for ChatGPT or Claude. Paste it into a fresh conversation with Notion connected: the model builds the workspace, prepares the runtime Project materials, verifies what it created, and returns the few interface steps that still require a person.

The generator runs entirely in the browser. It sends no learner configuration to this site or to an API.

## Why this is more than a tutor prompt

A useful chat is not automatically a learning system. Across conversations, an AI tutor can lose state, mistake an immediate corrected answer for mastery, repeat successful formats, and accumulate notes that never affect the next task.

English Learning OS separates:

1. **Bootstrap prompt** — a one-time installer, not a runtime tutor prompt;
2. **Project Instructions** — short always-on rules for ChatGPT or Claude;
3. **Method Source** — detailed teaching and evidence mechanics;
4. **Current Learning State** — a compact operational snapshot;
5. **Notion databases** — inspectable history and learning evidence.

The reference lesson loop is:

`independent attempt → limited feedback → fresh retry → changed-context transfer → delayed retrieval`

## What the bootstrap prompt does

- checks whether Notion tools are actually available;
- asks the learner to confirm one target parent page before writing;
- searches for an existing system to avoid silent duplicates;
- creates the minimal pages and databases;
- keeps initial, assisted, and delayed evidence separate;
- generates tailored Project Instructions and a Method Source;
- reads the result back instead of claiming unverified success;
- produces a short platform-specific manual setup guide;
- falls back to a complete copy-ready setup pack when Notion is unavailable.

## Repository map

- [`lib/generate-config.mjs`](lib/generate-config.mjs) — deterministic bootstrap-prompt generator;
- [`app/configurator.tsx`](app/configurator.tsx) — local browser configurator;
- [`docs/setup-guide.md`](docs/setup-guide.md) — end-user setup and fallback path;
- [`docs/architecture.md`](docs/architecture.md) — authority, state, and evidence model;
- [`templates/`](templates) — the runtime artifacts created by the setup process;
- [`examples/synthetic-learner.md`](examples/synthetic-learner.md) — fictional example only;
- [`docs/privacy.md`](docs/privacy.md) — data-minimisation and publishing boundary.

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
npm run build
```

## Scope and limitations

This is an engineering reference implementation, not evidence that the method is pedagogically superior. Automatic workspace creation requires a model conversation with working Notion read/write tools. Without them, the generated prompt can only produce a manual setup pack.

A model working from transcripts cannot reliably assess pronunciation, rhythm, stress, intonation, or full spoken intelligibility. Models can also create incorrect feedback or records; external state must remain visible and editable.

No personal learner records, private Notion links, real transcripts, workplace information, or proprietary materials are included.

## License

[MIT](LICENSE)
