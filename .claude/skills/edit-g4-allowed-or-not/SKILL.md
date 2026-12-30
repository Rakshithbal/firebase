---
name: edit-g4-allowed-or-not
description: "Use when a rule is followed in one place and broken in another; or when the user says G4 or \"Green allowed, red not allowed\"."
---

# G4 Green allowed, red not allowed

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** steady shots of a right and a wrong example.

## Steps
1. Show the right one in green.
2. Then only the wrong part in red.
3. Say which rule and from when.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"outline","points":[[300,500],[780,500],[780,760],[300,760]],"accent":"#ff3b30","at":2,"until":5},{"type":"title","text":"Not allowed","color":"#ff3b30","at":2.4,"until":5,"pos":[540,400]}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** accusing a real owner, unchecked rules.

Not looked at the clips yet? Open `edit-footage` first.
