---
name: edit-l6-empty-numbered-list
description: "Use when someone talks through a number of points; or when the user says L6 or \"Empty numbered list that fills in\"."
---

# L6 Empty numbered list that fills in

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a steady talking clip with space at one side or above.

## Steps
1. Show all the numbers from the first second.
2. Type each title as it is said.
3. Say the number out loud.
4. Best point last, and hint at it early.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"list","text":"5 checks before you pay","items":[[2,"Cover"],[8,"Hooks"],[15,"Cement date"],[22,"Water"],[29,"Curing"]],"at":0,"until":34}]}
```

**Avoid:** more than 9 points, showing the titles early.

Not looked at the clips yet? Open `edit-footage` first.
