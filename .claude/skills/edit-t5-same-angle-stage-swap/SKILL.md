---
name: edit-t5-same-angle-stage-swap
description: "Use when clips or photos were taken from the same place at different times: site, room, painting, cooking, make-up; or when the user says T5 or \"Same angle, stage by stage\"."
---

# T5 Same angle, stage by stage

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** 3 or more pictures from one fixed position. If the angle moves a little, line them up first.

## Steps
1. Line up two fixed points in every stage.
2. Swap about every 0.8 s on the beat.
3. Keep the last stage 2 s.
4. Small stage name in one fixed place.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"day1.mov","in":0,"out":0.8},{"src":"day30.mov","in":0,"out":0.8},{"src":"done.mov","in":0,"out":2.4,"join":"flash"}],"text":[{"type":"chapter","text":"Day 1","at":0,"until":0.8},{"type":"chapter","text":"Day 30","at":0.8,"until":1.6}]}
```

**Avoid:** different angles, showing the end first and then going slowly.

Not looked at the clips yet? Open `edit-footage` first.
