---
name: edit-l1-before-after-split
description: "Use when there are two versions of the same view: old and new, raw and finished, plan and built; or when the user says L1 or \"Before and after split\"."
---

# L1 Before and after split

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** two clips or photos with the same framing. Check the angle before promising it.

## Steps
1. Line both up on two fixed points.
2. Line starts at one side, rests in the middle, then opens to the after.
3. Two words at most per label.
4. End on the full after picture.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"before.mov","in":0,"out":6,"with":{"src":"after.mov"},"layout":"split"}]}
```

**Coded version, no footage needed:** the `before-after-split` skill.

**Avoid:** different angles, a staged before shown as real.

Not looked at the clips yet? Open `edit-footage` first.
