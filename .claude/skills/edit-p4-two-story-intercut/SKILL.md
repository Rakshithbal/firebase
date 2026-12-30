---
name: edit-p4-two-story-intercut
description: "Use when the footage shows two ways, two people or two places doing the same thing; or when the user says P4 or \"Two parallel stories cut together\"."
---

# P4 Two parallel stories cut together

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** matching clips of A and B with similar framing.

## Steps
1. Name both sides in the first second.
2. Cut A, B, A, B every 1 to 3 s with the same framing.
3. Tie them with a clock, date or step number.
4. Shorten the shots towards the end, then one closing line (G11).

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"a.mov","in":0,"out":2},{"src":"b.mov","in":0,"out":2},{"src":"a.mov","in":5,"out":6.5},{"src":"b.mov","in":5,"out":6.5}],"text":[{"type":"chapter","text":"With a plan","at":0,"until":2},{"type":"chapter","text":"Without","at":2,"until":4}]}
```

**Avoid:** sides that look the same, changing which side is which.

Not looked at the clips yet? Open `edit-footage` first.
