# Privacy boundary

English Learning OS is designed to work with less personal data, not more.

The website generator runs locally in the browser. It does not submit configuration to a server. The generated prompt is visible before it is copied, so the learner can inspect or edit every instruction.

## Website analytics

The public website uses Vercel Web Analytics to count page views and understand aggregate traffic. It does not send the learner's configurator choices or generated prompt as custom analytics events. The configurator remains browser-local and the site has no learner account or application backend.

## Store only useful learning context

Include information only when it can plausibly change task selection, difficulty, feedback, or review timing. A practical learning goal can be described without recording an employer, precise location, family information, health information, financial data, or private messages.

## Prefer abstractions

Replace sensitive context with an abstract constraint where possible:

- “prefers short voice-first sessions” instead of a medical or scheduling explanation;
- “needs practical travel situations” instead of itinerary details;
- “avoid storing personal names” instead of listing the people involved.

## Keep transcripts optional

Full raw transcripts are useful for explicit audits and debugging, but they create a larger privacy surface. A minimal setup can store only structured session evidence. If transcripts are enabled, do not read them during ordinary lessons and define a retention policy.

## Do not publish learner data

Before publishing a template, repository, screenshot, export, or demo:

- replace real learner state with synthetic data;
- remove Notion page and database identifiers;
- search the full Git history, not only the latest files;
- check screenshots, metadata, comments, test fixtures, and build artifacts;
- create the public repository from a clean history if sensitive data was ever committed.

The examples in this repository are synthetic and are not derived from a real learner's profile or transcript.

## Limit connector access

When running the bootstrap prompt, select one Notion parent page and keep all writes inside it. The model should search only that parent for duplicates, ask before reusing an existing system, and verify every write by reading it back. If Notion tools are unavailable or read-only, it must switch to a manual setup pack rather than claim success.
