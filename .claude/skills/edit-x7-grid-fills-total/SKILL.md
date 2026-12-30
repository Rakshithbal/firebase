---
name: edit-x7-grid-fills-total
description: "Use when area, stock, seats or parts add up to a total; or when the user says X7 or \"Grid fills while the total counts\"."
---

# X7 Grid fills while the total counts

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** a top view of the area, or a drawn grid.

## Steps
1. Draw the whole outline first.
2. Fill cell by cell.
3. Total counts at the same speed.
4. Stop on the final number.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"outline","points":[[250,600],[830,600],[830,1200],[250,1200]],"at":0,"until":6},{"type":"count","from":0,"to":1200,"after":" sq ft","at":1,"until":6,"seconds":3,"pos":[540,400]}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** cells that do not match the number.

Not looked at the clips yet? Open `edit-footage` first.
