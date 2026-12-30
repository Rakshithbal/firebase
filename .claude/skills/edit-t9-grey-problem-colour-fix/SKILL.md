---
name: edit-t9-grey-problem-colour-fix
description: "Use when the footage or voice has a problem and then a solution; or when the user says T9 or \"Grey for the problem, colour for the fix\"."
---

# T9 Grey for the problem, colour for the fix

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any footage. Works inside one clip or across two.

## Steps
1. Find the exact word where the fix starts.
2. Grey before it, warm colour after it.
3. Change in a quarter second on that word.
4. Sound opens up at the same moment.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"talk.mov","in":0,"out":8,"grade_before":"grey","grade":"warm","grade_from":4.2}]}
```

**Avoid:** switching back and forth, calling a real person or firm the problem.

Not looked at the clips yet? Open `edit-footage` first.
