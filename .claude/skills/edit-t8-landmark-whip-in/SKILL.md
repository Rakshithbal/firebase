---
name: edit-t8-landmark-whip-in
description: "Use when the reel is about a local place, shop, site or event and the area matters; or when the user says T8 or \"Landmark, then whip to the subject\"."
---

# T8 Landmark, then whip to the subject

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** one well-known local shot plus the subject.

## Steps
1. Landmark for 1 to 1.5 s with the place name.
2. Whip into the subject.
3. Never explain the landmark.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"landmark.mov","in":0,"out":1.3},{"src":"subject.mov","in":0,"out":4,"join":"whip"}],"text":[{"type":"chapter","text":"Hubballi","tag":"2 KM FROM HERE","at":0,"until":1.3}]}
```

**Avoid:** a landmark far from the real address, a long opening.

Not looked at the clips yet? Open `edit-footage` first.
