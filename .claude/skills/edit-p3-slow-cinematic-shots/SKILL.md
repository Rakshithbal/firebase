---
name: edit-p3-slow-cinematic-shots
description: "Use when footage is beautiful and steady and the mood is calm, premium or proud; or when the user says P3 or \"Slow cinematic shots, 3 to 5 s each\"."
---

# P3 Slow cinematic shots, 3 to 5 s each

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** steady wide and detail shots, tripod or gimbal, good light. Not shaky phone clips.

## Steps
1. One idea per shot, 3 to 5 s.
2. Plain cuts only.
3. A slow push of 4 to 8% on locked shots.
4. Order: wide, medium, detail, wide.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"wide.mov","in":0,"out":4,"zoom":[1,1.06],"grade":"warm"},{"src":"detail.mov","in":2,"out":5.5}]}
```

**Avoid:** effects, fast text, mixing with hyper cuts.

Not looked at the clips yet? Open `edit-footage` first.
