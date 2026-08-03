# Setup guide

The fastest path uses the website's bootstrap-prompt generator. The repository templates remain useful for inspection, manual setup, and recovery.

## Before starting

You need:

- ChatGPT or Claude;
- a private Notion workspace;
- a Notion tool with both read and write permission if you want automatic creation.

A connection that can only search or read Notion is not enough for automatic setup. It is still usable: the installer must recognise the limitation and return the complete manual setup pack instead of claiming that anything was created.

Use a new or empty Notion parent page. Do not grant access to a wider workspace than the setup needs.

## Recommended path

1. Open the [prompt generator](https://english-learning-os-ochre.vercel.app/#build).
2. Choose the target platform, approximate level, goal, current focus, session duration, frequency, practice format, and feedback style.
3. Copy the generated master setup prompt.
4. Open a fresh ChatGPT or Claude conversation. For automatic setup, confirm that the available Notion tool can both read and write.
5. Paste the prompt.
6. Confirm the exact Notion parent page and the configuration before allowing writes.
7. Let the model create and read back the structure.
8. Complete only the manual Project actions it lists.
9. Run the generated verification prompt before the first lesson.
10. Start the optional calibration session only after verification succeeds.

The bootstrap prompt is intentionally interactive. It should not write until the target page and configuration are confirmed.

The default practice format is voice input plus Read Aloud in the normal Project chat. One typed answer does not change that default. Choose mixed or mostly text only when it better matches your needs.

## What should be created

One root page named `English Learning OS` containing:

- Learner Profile;
- Current Learning State;
- Method Source;
- How to Use;
- Sessions database;
- Language Patterns database;
- Practical Skills database;
- Learning Queue database.

Sessions is the authoritative learning history. Other databases are derived working views and must remain reconcilable against Sessions.

Each Session separates Duration, Channel, Primary Skill, Learning Strand, Task Family, and Mechanic. This makes it possible to see whether lessons are actually balancing listening, speaking, interaction, language focus, and fluency rather than only changing topics.

## Manual actions that remain

Models usually cannot finish product-interface actions on your behalf. Expect to:

1. create a private Project in ChatGPT or Claude;
2. paste the generated Project Instructions;
3. add the generated Method Source to Project knowledge;
4. grant the Project access only to the new Notion root when supported;
5. paste the verification prompt into the first Project chat.

The exact interface labels can change. Follow current product wording rather than forcing an outdated label from this guide.

## If Notion cannot write

The generated prompt must not claim that it created anything. Instead, it should return:

- all page content as copy-ready Markdown;
- the exact database properties and select options;
- the order for creating databases and then relations;
- Project Instructions;
- Method Source;
- a manual verification checklist.

Build the four databases before adding relation properties. This avoids relations pointing to missing or duplicate databases.

## First calibration

Scale the calibration to the selected lesson duration:

- 5–8 minutes: spontaneous response plus comprehension or transfer;
- 10–15 minutes: spontaneous response, one complication or comprehension task, and retry or transfer;
- 20 minutes or more: spontaneous response, complication, comprehension through decision or inference, and retry or transfer.

Possible components are:

- a spontaneous response;
- one follow-up complication;
- comprehension through a decision, inference, or appropriate response;
- one retry or transfer after feedback.

The purpose is to collect starting evidence, not assign a definitive overall CEFR level.

## Voice-first lessons

Voice input plus Read Aloud is the predictable default for spoken lessons. Real-time Voice is useful for freer conversation, but connected-tool access can vary. If the tutor cannot write during a voice call, finish the learning cycle and synchronise one verified Session afterwards in a tool-capable chat.

Listening to normal tutor replies adds exposure but is not a listening-comprehension test. A dedicated listening task gives the purpose first, presents a separate passage, collects the first answer before text support, and normally allows one replay.

## Maintenance

Every few weeks:

- remove fields that never affect task selection;
- check whether task families or topics are becoming repetitive;
- verify that delayed retrieval is actually scheduled and performed;
- reconcile derived patterns and skills against Sessions;
- keep Project Instructions short and move detail into Method Source;
- update templates without rewriting historical evidence.

For a method-version change, follow [the upgrade guide](upgrading.md) rather than rerunning the installer into a new root.
