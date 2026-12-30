---
name: edit-g14-proof-montage
description: "Use when a person or business says they know their work; or when the user says G14 or \"Short montage that proves experience\"."
---

# G14 Short montage that proves experience

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** real clips: at work, teaching, with customers, finished jobs.

## Steps
1. 3 to 5 shots of about 1 s under the voice.
2. Real places, real people who agreed.
3. Best known first.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"talk.mov","in":0,"out":3},{"src":"site.mov","in":0,"out":1},{"src":"class.mov","in":0,"out":1},{"src":"handover.mov","in":0,"out":1.2}]}
```

**Avoid:** stock footage, borrowed work.

Not looked at the clips yet? Open `edit-footage` first.
