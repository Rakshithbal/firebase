---
name: edit-c3-dive-in-zoom-chain
description: "Use when the voice goes from the whole to one small detail; or when the user says C3 or \"Zoom chain from big to small\"."
---

# C3 Zoom chain from big to small

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** the same subject filmed wide, medium and close, or one sharp 4K clip.

## Steps
1. One zoom per sentence.
2. Each ends on the thing being named.
3. The next shot starts at the same spot.
4. Go back out only at the end.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"wide.mov","in":0,"out":2.5,"zoom":[1,1.8],"zoom_at":[0.6,0.5]},{"src":"medium.mov","in":0,"out":2.5,"zoom":[1,1.8],"zoom_at":[0.5,0.55]},{"src":"close.mov","in":0,"out":3}]}
```

**Avoid:** zooming past what the clip can hold: 4K allows about 2x.

Not looked at the clips yet? Open `edit-footage` first.
