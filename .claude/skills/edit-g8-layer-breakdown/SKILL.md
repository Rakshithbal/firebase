---
name: edit-g8-layer-breakdown
description: "Use when a finished picture, dish, outfit or render was made in layers; or when the user says G8 or \"Layer by layer breakdown\"."
---

# G8 Layer by layer breakdown

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** the same framing at every layer.

## Steps
1. Finished picture for 1 s.
2. Back to layer one.
3. Add one layer every 1.2 s with its name and number.
4. End finished.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"chapter","text":"Base","tag":"1 / 5","at":1,"until":2.2},{"type":"chapter","text":"Light","tag":"2 / 5","at":2.2,"until":3.4}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** framing that shifts between layers.

Not looked at the clips yet? Open `edit-footage` first.
