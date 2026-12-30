---
name: edit-l8-progress-panel
description: "Use when a lesson has 3 or 4 rules that add up; or when the user says L8 or \"Progress panel, one row per rule\"."
---

# L8 Progress panel, one row per rule

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** any footage that gets better rule by rule.

## Steps
1. Thin rows, visible from the start.
2. A row draws in as its rule is taught.
3. The picture improves at the same moment.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"bar","text":"Light","keys":[[3,0],[4,1]],"at":0,"until":12,"pos":[540,1180]},{"type":"bar","text":"Sound","keys":[[7,0],[8,1]],"at":0,"until":12,"pos":[540,1310]}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** more than 4 rows, rows without a visible change.

Not looked at the clips yet? Open `edit-footage` first.
