---
name: edit-t1-real-to-cgi-match-cut
description: "Use when the user has footage of a model, toy, drawing or empty place and a render or AI picture of the real thing; or when the user says T1 or \"Real to made-up match cut\"."
---

# T1 Real to made-up match cut

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** two clips with the same angle, size and direction of movement.

## Steps
1. Match the angle first, then the lens, then the light.
2. Cut in the middle of a movement.
3. Four blurred frames across the join.
4. Hold the second picture longer.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"cardboard_model.mov","in":1,"out":3.4},{"src":"render.mp4","in":0,"out":4,"join":"whip"}]}
```

**Avoid:** different angles, a dissolve.

Not looked at the clips yet? Open `edit-footage` first.
