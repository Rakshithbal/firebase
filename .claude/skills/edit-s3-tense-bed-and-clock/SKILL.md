---
name: edit-s3-tense-bed-and-clock
description: "Use when a story has a deadline or a threat; or when the user says S3 or \"Tense music with clock ticks\"."
---

# S3 Tense music with clock ticks

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** night, waiting, searching, an argument.

## Steps
1. Low, steady bed.
2. A tick at each time jump.
3. Everything stops at the turning point.
4. Quiet end.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"sound":{"music":"tense.mp3","music_db":-14,"fx":[[4,"tick"],[8,"tick"],[12,"tick"]]}}
```

**Avoid:** jump scares, over 85% volume under speech.

Not looked at the clips yet? Open `edit-footage` first.
