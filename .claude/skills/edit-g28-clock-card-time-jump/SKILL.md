---
name: edit-g28-clock-card-time-jump
description: "Use when the story skips hours, days or years; or when the user says G28 or \"Clock card that jumps the story\"."
---

# G28 Clock card that jumps the story

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** two clips from the same place at different times.

## Steps
1. Last quiet frame.
2. Clock or date for 0.6 to 1 s.
3. Same place, later.
4. One tick sound, then a change in the sound of the place.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"road.mov","in":0,"out":4},{"seconds":0.9,"bg":"#07080c"},{"src":"road_late.mov","in":0,"out":4}],"text":[{"type":"clock","text":"11:55","label":"Same night","bg":"#07080c","at":4,"until":4.9}]}
```

**Avoid:** jumps without a reason.

Not looked at the clips yet? Open `edit-footage` first.
