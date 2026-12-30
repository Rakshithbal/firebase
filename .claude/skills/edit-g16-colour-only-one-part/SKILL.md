---
name: edit-g16-colour-only-one-part
description: "Use when one part of the picture is the whole point; or when the user says G16 or \"Colour only the part that matters\"."
---

# G16 Colour only the part that matters

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** a steady shot with one clear part.

## Steps
1. Everything grey.
2. Only that part in colour or yellow.
3. Same colour for it to the end.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"steel.mov","in":0,"out":5,"grade":"grey"}],"text":[{"type":"outline","points":[[420,820],[660,820],[660,900],[420,900]],"at":0.8,"until":5}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** two coloured parts. reel.py can outline a part; colouring only a moving part needs a mask.

Not looked at the clips yet? Open `edit-footage` first.
