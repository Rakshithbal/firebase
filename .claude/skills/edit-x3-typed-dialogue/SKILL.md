---
name: edit-x3-typed-dialogue
description: "Use when two voices, a customer chat or a question and answer; or when the user says X3 or \"Typed questions and answers\"."
---

# X3 Typed questions and answers

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** calm footage, or a clip with two speakers.

## Steps
1. Question in one colour, answer in another, always the same.
2. Type at speaking speed.
3. Each answer raises the next question.
4. Soft typing sound.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"type","text":"How does this roof stand?","color":"#c62828","at":0,"until":3,"pos":[540,380]},{"type":"type","text":"It pushes sideways.","at":3,"until":6,"pos":[540,1250]}]}
```

**Avoid:** real private messages, long paragraphs.

Not looked at the clips yet? Open `edit-footage` first.
