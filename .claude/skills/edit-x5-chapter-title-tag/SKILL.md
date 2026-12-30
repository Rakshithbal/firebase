---
name: edit-x5-chapter-title-tag
description: "Use when a reel over 30 s has parts; or when the user says X5 or \"Chapter title with a small tag\"."
---

# X5 Chapter title with a small tag

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any longer edit.

## Steps
1. Same place and style every time.
2. Title is a fact, tag is the part name.
3. 2 to 3 s each.
4. 3 to 6 chapters.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"chapter","text":"One piece","tag":"PRECAST","at":2,"until":5}]}
```

**Avoid:** a chapter every few seconds.

Not looked at the clips yet? Open `edit-footage` first.
