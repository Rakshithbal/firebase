---
name: edit-s5-song-over-complete-build
description: "Use when a complete job was filmed from start to finish; or when the user says S5 or \"No voice, a song over the whole job\"."
---

# S5 No voice, a song over the whole job

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** clips of every step in order: build, cooking, packing, make-up.

## Steps
1. Every step shown once, in the true order.
2. Touches and tools close up.
3. Longer shots at the start and the end.
4. Finished result last, at its best light.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"step1.mov","in":0,"out":2},{"src":"step2.mov","in":0,"out":1.5},{"src":"done.mov","in":0,"out":4}],"sound":{"music":"song.mp3","mute_footage":true}}
```

**Avoid:** missing steps, talking over it.

Not looked at the clips yet? Open `edit-footage` first.
