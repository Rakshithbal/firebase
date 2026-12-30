---
name: edit-t12-tilted-frame
description: "Use when there is a clear reaction, shock or joke in the clip; or when the user says T12 or \"Tilted frame on a reaction\"."
---

# T12 Tilted frame on a reaction

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a face or person reacting, with some space around.

## Steps
1. Tilt 5 to 10 degrees over the reaction.
2. Cut to the next shot while it is still tilted.
3. Once per reel.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"react.mov","in":1,"out":2.6,"tilt":[0,8],"zoom":[1,1.15]},{"src":"next.mov","in":0,"out":3}]}
```

**Avoid:** sad or serious moments, more than 10 degrees.

Not looked at the clips yet? Open `edit-footage` first.
