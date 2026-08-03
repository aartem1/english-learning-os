# English Learning OS

An open-source reference implementation for creating a personalised AI English tutor with persistent, inspectable learning state in Notion.

**Live site:** [English](https://english-learning-os-ochre.vercel.app) · [Русский](https://english-learning-os-ochre.vercel.app/ru)

The website generates one self-contained bootstrap prompt for ChatGPT or Claude. Paste it into a fresh conversation with a Notion tool that can read and write: the model builds the workspace, prepares the runtime Project materials, verifies what it created, and returns the few interface steps that still require a person. With read-only or no Notion access, the same prompt produces a complete manual setup pack.

The generator runs entirely in the browser. It sends no learner configuration to this site or to an API.

## Engineering highlights

- deterministic, dependency-free prompt generation with Node test coverage;
- a versioned canonical Method Source shared by the installer and repository template;
- Next.js App Router with separate English and Russian document roots;
- website language and generated learning-system language are independent;
- a client-only configurator with no backend, account, or API key; Vercel Web Analytics records aggregate page views, while learner configuration stays local;
- a layered runtime model that separates instructions, method, current state, and evidence;
- automatic Notion setup with confirmation, duplicate checks, read-back verification, and a complete manual fallback;
- synthetic examples and explicit privacy boundaries instead of real learner data;
- security headers, automated dependency updates, and GitHub Actions checks for audit, lint, tests, and the production build.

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

Voice input plus Read Aloud is the recommended default. It increases both spoken production and auditory exposure while preserving a predictable project-chat workflow. Dedicated listening-comprehension tasks remain separate: they create an information gap, collect an answer before text support, and test meaning rather than simple retelling.

## What the bootstrap prompt does

- checks whether Notion tools are actually available;
- asks the learner to confirm one target parent page before writing;
- searches for an existing system to avoid silent duplicates;
- creates the minimal pages and databases;
- keeps initial, assisted, and delayed evidence separate;
- tracks Primary Skill, four learning strands, Channel, and Duration separately;
- turns selected priorities into concrete lesson behaviours for fluency, interaction, listening, and other skills;
- generates tailored Project Instructions and a Method Source;
- reads the result back instead of claiming unverified success;
- produces a short platform-specific manual setup guide;
- falls back to a complete copy-ready setup pack when Notion is unavailable.

## Repository map

- [`lib/generate-config.mjs`](lib/generate-config.mjs) — deterministic bootstrap-prompt generator;
- [`app/configurator.tsx`](app/configurator.tsx) — local browser configurator;
- [`docs/setup-guide.md`](docs/setup-guide.md) — end-user setup and fallback path;
- [`docs/architecture.md`](docs/architecture.md) — authority, state, and evidence model;
- [`docs/upgrading.md`](docs/upgrading.md) — safe method upgrades without resetting history;
- [`templates/`](templates) — the runtime artifacts created by the setup process;
- [`examples/synthetic-learner.md`](examples/synthetic-learner.md) — fictional example only;
- [`docs/privacy.md`](docs/privacy.md) — data-minimisation and publishing boundary.

## Local development

Requires Node.js 24.x.

```bash
npm ci
npm run dev
```

Quality checks:

```bash
npm run lint
npm test
npm run build
```

## Scope and limitations

This is an engineering reference implementation, not evidence that the method is pedagogically superior. Automatic workspace creation requires a model conversation with working Notion read/write tools. A standard read-only Notion connection cannot create the system; the generated prompt falls back to a manual setup pack.

A model working from transcripts cannot reliably assess pronunciation, rhythm, stress, intonation, or full spoken intelligibility. Models can also create incorrect feedback or records; external state must remain visible and editable.

No personal learner records, private Notion links, real transcripts, workplace information, or proprietary materials are included.

## License

[MIT](LICENSE)
