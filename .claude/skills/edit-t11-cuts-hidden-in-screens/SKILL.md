---
name: edit-t11-cuts-hidden-in-screens
description: "Use when the footage is a screen recording or a phone or laptop being used; or when the user says T11 or \"Cuts hidden in screen changes\"."
---

# T11 Cuts hidden in screen changes

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** screen recordings with page changes, menus or loading moments.

## Steps
1. Cut only when the screen itself changes.
2. Remove waiting and typing.
3. Zoom to the part being used.
4. Pointer always visible.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"screen.mp4","in":2,"out":4,"fit":"whole"},{"src":"screen.mp4","in":9,"out":12,"zoom":[1.4,1.5],"zoom_at":[0.5,0.3]}]}
```

**Avoid:** jumps in the middle of a page, private data on screen.

Not looked at the clips yet? Open `edit-footage` first.
