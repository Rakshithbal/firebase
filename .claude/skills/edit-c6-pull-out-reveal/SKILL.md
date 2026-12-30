---
name: edit-c6-pull-out-reveal
description: "Use when a detail should turn out to be part of something bigger; or when the user says C6 or \"Pull out at the end\"."
---

# C6 Pull out at the end

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a detail shot that widens, a drone rise, or one sharp 4K wide clip.

## Steps
1. Stay close long enough to raise a question.
2. Pull back in one smooth move of 3 to 5 s.
3. Last thing seen is the whole.
4. No text during the move.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"wide4k.mov","in":0,"out":5,"zoom":[2,1],"zoom_at":[0.5,0.6],"zoom_ease":1}]}
```

**Avoid:** cutting to the wide shot when a move is possible.

Not looked at the clips yet? Open `edit-footage` first.
