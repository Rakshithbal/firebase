---
name: edit-l10-one-poster-pointed-at
description: "Use when a flow, plan or price list must be explained quickly; or when the user says L10 or \"One big poster, filmed and pointed at\"."
---

# L10 One big poster, filmed and pointed at

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** handheld footage of a printed sheet or a screen, with a finger pointing.

## Steps
1. Finger leads, camera follows.
2. Zoom to the part being named.
3. Whole poster at the start and at the end.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"poster.mov","in":0,"out":3},{"src":"poster.mov","in":3,"out":9,"zoom":[1.5,1.6],"zoom_at":[0.4,0.35]}]}
```

**Avoid:** unreadable small print, glare.

Not looked at the clips yet? Open `edit-footage` first.
