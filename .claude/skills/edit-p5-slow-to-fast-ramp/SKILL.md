---
name: edit-p5-slow-to-fast-ramp
description: "Use when a clip or a set of clips builds up to one reveal; or when the user says P5 or \"Slow to fast\"."
---

# P5 Slow to fast

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** clips that lead to a peak: car, dance, outfit, dish, finished room. 60 fps clips allow slow motion.

## Steps
1. Shot lengths about 3, 2, 1.5, 1, 0.5 s.
2. Let speed rise inside the shots with "speed":[start,end].
3. Stop dead on the reveal and hold it 1.5 s.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"a.mov","in":0,"out":3},{"src":"b.mov","in":0,"out":4,"speed":[0.6,3]},{"src":"reveal.mov","in":1,"out":2.8,"join":"flash"}]}
```

**Avoid:** speed-ups over speech, slowing a 30 fps clip below 0.5.

Not looked at the clips yet? Open `edit-footage` first.
