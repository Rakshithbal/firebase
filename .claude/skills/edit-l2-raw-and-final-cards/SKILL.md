---
name: edit-l2-raw-and-final-cards
description: "Use when the edit or the craft itself is the subject; or when the user says L2 or \"Raw clip and finished clip side by side\"."
---

# L2 Raw clip and finished clip side by side

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** the untouched clip and its finished version, same moment.

## Steps
1. Same time in both.
2. Raw small and grey, finished large and in colour.
3. Label them RAW and FINAL.
4. 5 to 10 s, then stop.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"raw.mov","in":0,"out":6,"grade":"flat","with":{"src":"final.mp4"},"layout":"cards"}]}
```

**Avoid:** faking the raw side to look worse.

Not looked at the clips yet? Open `edit-footage` first.
