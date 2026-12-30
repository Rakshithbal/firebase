---
name: edit-l9-left-or-right-test
description: "Use when two things go through the same test and one wins; or when the user says L9 or \"LEFT or RIGHT test\"."
---

# L9 LEFT or RIGHT test

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** two matching clips of the same action.

## Steps
1. Same action on both sides at the same time.
2. Ask LEFT or RIGHT before the result.
3. Wait 1.5 s.
4. Show the result in slow motion.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"left.mov","in":0,"out":8,"with":{"src":"right.mov"},"layout":"halves"}],"text":[{"type":"boards","text":"Which one breaks first?","a":"LEFT","b":"RIGHT","at":1,"until":4}]}
```

**Avoid:** AI pictures shown as a real test, a result that is not clear.

Not looked at the clips yet? Open `edit-footage` first.
