---
name: edit-l3-presenter-over-stage
description: "Use when a person talks about pictures, screens or examples; or when the user says L3 or \"Presenter small, examples big\"."
---

# L3 Presenter small, examples big

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a talking clip plus the things being talked about.

## Steps
1. Examples fill the frame.
2. Presenter in a lower corner, clear of captions and app buttons.
3. Example changes when it is named.
4. Full-size face for the first and last line.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"examples.mp4","in":0,"out":8,"with":{"src":"talk.mov","zoom":[1.6,1.6],"zoom_at":[0.5,0.3]},"layout":"pip","pip_at":[250,1230]}]}
```

**Avoid:** covering the example, a moving presenter window.

Not looked at the clips yet? Open `edit-footage` first.
