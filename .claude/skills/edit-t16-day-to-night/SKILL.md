---
name: edit-t16-day-to-night
description: "Use when one place was filmed in day and night, or a place looks best when lamps come on; or when the user says T16 or \"Day turns to night in the same frame\"."
---

# T16 Day turns to night in the same frame

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** two clips from the same position, day and evening. With only a day clip a dark look is possible but lamps will not light.

## Steps
1. Lock both clips to the same framing.
2. Day, darken over 1.5 s, then night.
3. Lamps or windows come on one by one if available.
4. Quiet moment before the lights.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"day.mov","in":0,"out":3,"grade_before":"none","grade":"night","grade_from":1.4},{"src":"night.mov","in":0,"out":4}]}
```

**Coded version, no footage needed:** the `cinematic-3d-film` skill.

**Avoid:** calling a darkened day clip a night shot.

Not looked at the clips yet? Open `edit-footage` first.
