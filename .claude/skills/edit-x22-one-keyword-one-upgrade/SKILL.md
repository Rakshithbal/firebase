---
name: edit-x22-one-keyword-one-upgrade
description: "Use when teaching terms, or showing how a room, dish, edit or design gets better step by step; or when the user says X22 or \"One keyword, one visible upgrade\"."
---

# X22 One keyword, one visible upgrade

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** the same view at each step.

## Steps
1. Keyword on screen.
2. Exactly that one thing changes.
3. 1.5 to 3 s each.
4. Plain start, finished end, then both side by side.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"plain.mov","in":0,"out":2},{"src":"with_lamp.mov","in":0,"out":2,"join":"flash"}],"text":[{"type":"title","text":"Warm lamp","at":2,"until":4,"pos":[540,330]}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** two changes at once.

Not looked at the clips yet? Open `edit-footage` first.
