---
name: edit-x14-one-big-word
description: "Use when a calm talking clip needs captions that carry the point; or when the user says X14 or \"One big word, one small line\"."
---

# X14 One big word, one small line

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** one steady set-up with space above the head. If the face fills the frame use X2 low down instead.

## Steps
1. Small line carries the sentence.
2. Big word lands last, on the word.
3. Above the head, never on the face.
4. Clear before the next pair.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"bigsmall","small":"I was hiding","big":"BEHIND","at":0.4,"until":2.4}]}
```

**Coded version, no footage needed:** the `editing-moves-kit` skill (code X14).

**Avoid:** two big lines, stressing the wrong word.

Not looked at the clips yet? Open `edit-footage` first.
