---
name: edit-g15-ask-in-the-middle
description: "Use when a reel over 40 s asks for a follow, save or comment; or when the user says G15 or \"Ask in the middle\"."
---

# G15 Ask in the middle

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any long edit.

## Steps
1. Place it at 40 to 55%, just after a useful point.
2. 3 s or less.
3. Go straight back to an open question.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"title","text":"Save this.\nPart 2 needs it.","key":["save"],"at":18,"until":20.5}]}
```

**Avoid:** asking in the first 5 s, asking three times.

Not looked at the clips yet? Open `edit-footage` first.
