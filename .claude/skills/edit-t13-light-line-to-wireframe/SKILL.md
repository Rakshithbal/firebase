---
name: edit-t13-light-line-to-wireframe
description: "Use when a finished object or room should be shown turning into its drawing; or when the user says T13 or \"Light line wipes finished to line drawing\"."
---

# T13 Light line wipes finished to line drawing

**Made from:** drawing, code or 3D. Footage alone cannot make this one; real clips can open it or prove it.

**Right footage:** two pictures with exactly the same framing: finished and lines.

## Steps
1. Same framing for both.
2. A bright line moves across in about 1 s.
3. Lines stay long enough to look at.
4. Wipe back if there is time.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"finished.mp4","in":0,"out":3,"with":{"src":"lines.mp4"},"layout":"split","line":[[0,1],[0.3,1],[0.7,0],[1,0]]}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** framing that does not match, a fast wipe.

Not looked at the clips yet? Open `edit-footage` first.
