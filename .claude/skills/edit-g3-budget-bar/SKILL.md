---
name: edit-g3-budget-bar
description: "Use when money, area or time is used up step by step; or when the user says G3 or \"Budget bar that fills\"."
---

# G3 Budget bar that fills

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** clips of each thing that uses it up.

## Steps
1. Bar on top the whole time.
2. Fills when each item is shown.
3. Turns red over the limit.
4. Say the limit at the start.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"bar","text":"Budget","keys":[[1,0],[2,0.3],[5,0.3],[6,0.7],[9,0.7],[10,1.1]],"at":0,"until":12}]}
```

**Avoid:** guessing amounts.

Not looked at the clips yet? Open `edit-footage` first.
