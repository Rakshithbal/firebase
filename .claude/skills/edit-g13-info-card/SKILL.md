---
name: edit-g13-info-card
description: "Use when before and after numbers, plan and price, old way and new way; or when the user says G13 or \"Info card with two columns\"."
---

# G13 Info card with two columns

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** a talking clip or a plain shot.

## Steps
1. Two columns, three rows at most.
2. Rows arrive one by one.
3. Good side coloured.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"type","text":"Before: 2 days   Now: 2 hours","bg":"#1b46d1","color":"#ffffff","at":1,"until":5,"pos":[540,420]}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** crowded tables.

Not looked at the clips yet? Open `edit-footage` first.
