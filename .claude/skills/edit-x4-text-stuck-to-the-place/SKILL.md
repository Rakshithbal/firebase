---
name: edit-x4-text-stuck-to-the-place
description: "Use when words should look like part of a real place; or when the user says X4 or \"Text stuck to walls and roads\"."
---

# X4 Text stuck to walls and roads

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** slow, steady footage with flat walls, roads or floors.

## Steps
1. Choose a flat surface.
2. Lock the text to it for the whole shot.
3. Match its angle and light.
4. 3 words at most.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"title","text":"40 FEET ROAD","at":0.5,"until":3,"pos":[540,1180],"size":110,"font":"tall"}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** text sliding on the wall, fast shots. reel.py places text on a locked or very steady shot only; a moving shot needs tracking first.

Not looked at the clips yet? Open `edit-footage` first.
