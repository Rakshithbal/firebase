---
name: edit-t10-cut-to-real-proof
description: "Use when an animation, claim or talking clip needs to be believed; or when the user says T10 or \"Cut to a real proof shot\"."
---

# T10 Cut to a real proof shot

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** 1 to 2 s of plain real footage of the thing being claimed.

## Steps
1. Say the claim.
2. Cut to the real shot on the key word.
3. 1 to 2 s, no effects, real sound.
4. Go straight back.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"talk.mov","in":0,"out":4},{"src":"real_site.mov","in":2,"out":3.6},{"src":"talk.mov","in":4,"out":9}]}
```

**Avoid:** stock clips shown as your own work, long proof.

Not looked at the clips yet? Open `edit-footage` first.
