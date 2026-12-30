---
name: edit-c4-fixed-top-down
description: "Use when hands, cooking, drawing, building or packing were filmed from above; or when the user says C4 or \"Fixed view from above, work progresses\"."
---

# C4 Fixed view from above, work progresses

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a locked top-down clip or a set of them.

## Steps
1. Keep the view exactly fixed.
2. Remove the waiting, keep the touches.
3. Speed the dull parts 4 to 8 times.
4. Name each stage in one fixed place.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"top.mov","in":0,"out":3},{"src":"top.mov","in":3,"out":27,"speed":8},{"src":"top.mov","in":27,"out":31}]}
```

**Avoid:** moving the camera, cutting away.

Not looked at the clips yet? Open `edit-footage` first.
