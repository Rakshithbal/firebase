---
name: edit-p7-too-fast-to-read
description: "Use when a dense list should make people pause and save the reel; or when the user says P7 or \"Too fast to read on purpose\"."
---

# P7 Too fast to read on purpose

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any calm background clip or a talking shot with space above the head.

## Steps
1. One steady shot.
2. Change a full text card every 0.5 s.
3. Keep one title fixed so the subject is clear.
4. Under 10 s in total.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"title","text":"10 questions to ask","at":0,"until":8,"pos":[540,300]},{"type":"note","text":"1. Who signs the drawing?","at":0,"until":0.5,"size":46,"pos":[540,760]},{"type":"note","text":"2. What is not included?","at":0.5,"until":1,"size":46,"pos":[540,760]}]}
```

**Avoid:** important safety or price information, using it often.

Not looked at the clips yet? Open `edit-footage` first.
