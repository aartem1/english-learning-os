# Upgrading English Learning OS

The current public method version is `2026-08-03.1`. A method upgrade changes teaching rules, not the learner's history.

## Before changing anything

1. Read the installed Method Source version, Project Instructions, Current Learning State, and the latest verified Session.
2. Confirm the existing English Learning OS root. Do not create a second root or replacement databases.
3. Check that Sessions remains the authoritative history and note any partial or uncertain previous synchronisation.

## Safe upgrade

1. Replace Method Source with the new canonical template.
2. Update Project Instructions in the same operation so their method version and delivery rules match.
3. Update the method version in Learner Profile, Current Learning State, and How to Use.
4. Add any new Session properties to the existing Sessions database. For this version, add Duration, Channel, and Primary Skill, and change Learning Strand to the four-strand model.
5. Leave historical records intact. Populate new historical fields only when the value is supported by the original Session evidence; otherwise leave them empty or mark them Unknown.
6. Preserve relations, database IDs, due reviews, pattern evidence, skill evidence, and the recorded Session count.
7. Read back the updated artifacts and verify their versions, properties, and relations.

## Migrating the old Learning Strand field

The earlier public schema used Speaking, Listening, Interaction, Grammar, Vocabulary, Writing, and Mixed as Learning Strand options. Those values describe a primary skill.

Safest migration:

1. Rename the existing property to Primary Skill.
2. Map Grammar and Vocabulary to Language Control only when that interpretation is supported; otherwise keep the original value in a note and leave Primary Skill unset.
3. Create a new Learning Strand property with Meaning-focused Input, Meaning-focused Output, Language Focus, and Fluency Development.
4. Do not guess historical strands from topic names alone.

## Verification prompt

Use this after the upgrade:

> Read the installed Project Instructions, Method Source, Current Learning State, and Sessions schema. Do not start a lesson. Report the method version in each artifact, list the Session classification fields, confirm that existing Session history and relations were preserved, and name any mismatch or unknown migration value precisely.

If any write is uncertain, search for the expected existing record before retrying. Never duplicate a page, database, or Session to bypass uncertainty.
