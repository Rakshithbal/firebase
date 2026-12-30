---
name: edit-p6-seamless-loop
description: "Use when the reel is under about 15 s and should be watched twice; or when the user says P6 or \"Seamless loop\"."
---

# P6 Seamless loop

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** footage that returns to the same view, or a still end you can match to the opening.

## Steps
1. Choose the opening picture first.
2. End on the same shot, same framing, same colour, so that the last "out" equals the first "in" of the same clip.
3. Cut the music at a bar so it also loops.
4. Play the end into the start and look at the join.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"a.mov","in":2,"out":5},{"src":"b.mov","in":0,"out":4},{"src":"a.mov","in":0,"out":2}]}
```

**Avoid:** a fade to black, a goodbye card, a logo at the end.

Not looked at the clips yet? Open `edit-footage` first.
