# Minimal Notion schema

Property names are suggestions, but the distinctions between initial, assisted, and delayed evidence should remain explicit.

## Sessions

Authoritative history of meaningful learning cycles.

- **Name** — title
- **Date** — date
- **Duration** — number: minutes
- **Channel** — select: Voice, Text, Mixed
- **Primary Skill** — select: Speaking, Listening, Interaction, Reading, Writing, Mediation, Repair, Language Control
- **Learning Strand** — select: Meaning-focused Input, Meaning-focused Output, Language Focus, Fluency Development
- **Task Family** — select: Conversation, Decision, Explanation, Story, Comprehension, Repair, Writing
- **Mechanic** — text or select
- **Topic** — text
- **Initial Result** — rich text
- **Support Level** — number: 0–3
- **Feedback** — rich text
- **Retry Result** — rich text; immediate retry only
- **Delayed Result** — rich text; blank until later retrieval
- **Evidence Collected** — rich text
- **Next Focus** — rich text
- **Patterns** — relation to Language Patterns
- **Skills** — relation to Practical Skills

## Language Patterns

Repeated language evidence. Do not create a durable pattern from one ordinary mistake.

- **Pattern** — title
- **Type** — select: Grammar, Vocabulary, Naturalness, Structure, Repair
- **Observed Form** — rich text
- **Preferred Form** — rich text
- **Explanation** — rich text
- **Status** — select: Candidate, Active, Reviewing, Stable
- **Evidence Count** — number
- **Last Seen** — date
- **Next Review** — date
- **Sessions** — relation to Sessions

## Practical Skills

Observable communication abilities across contexts.

- **Skill** — title
- **Area** — select: Production, Comprehension, Interaction, Mediation, Repair
- **Stage** — select: Unassessed, Emerging, Developing, Reliable
- **Confidence** — select: Low, Medium, High
- **Evidence Summary** — rich text
- **Next Observable Result** — rich text
- **Last Checked** — date
- **Sessions** — relation to Sessions

## Learning Queue

Future practice and evidence needs.

- **Item** — title
- **Reason** — rich text
- **Priority** — select: Low, Medium, High
- **Status** — select: Queued, Due, In Progress, Done
- **Due** — date
- **Suggested Mechanic** — text
- **Evidence Needed** — rich text
- **Pattern** — optional relation to Language Patterns
- **Skill** — optional relation to Practical Skills

## Optional: Achievements

Use only for evidence-backed milestones. Achievements should not control lesson selection.

- **Achievement** — title
- **Criterion** — rich text
- **Evidence** — rich text
- **Date** — date
- **Session** — relation to Sessions

## Optional: Raw Lesson Logs

Full transcripts increase privacy and storage cost. Add them only for explicit audit or debugging needs. Never use existing raw logs as ordinary teaching context.

- **Name** — title
- **Date** — date
- **Transcript** — rich text or file
- **Character Count** — number
- **Complete** — checkbox
- **Session** — one-to-one relation to Sessions
