---
name: edit-g5-plot-outline
description: "Use when drone or high footage shows land, a building or an event ground; or when the user says G5 or \"Plot outline with its size\"."
---

# G5 Plot outline with its size

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a drone shot that hovers or moves very slowly.

## Steps
1. Take corner points from a still of that exact moment.
2. Draw the line round it in 0.7 s.
3. Then the size.
4. Remove before the drone moves.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"outline","points":[[330,700],[760,680],[800,1060],[300,1090]],"at":1,"until":4},{"type":"title","text":"1,200 sq ft","at":1.7,"until":4,"pos":[540,600]}]}
```

**Avoid:** borders nobody confirmed, a drone shot that moves fast.

Not looked at the clips yet? Open `edit-footage` first.
