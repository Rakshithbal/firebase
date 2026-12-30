---
name: edit-p1-one-continuous-shot
description: "Use when one calm thought or a journey should play without a cut, or a road, walk or drone clip has a steady move for 7 s or more; or when the user says P1 or \"One continuous shot\"."
---

# P1 One continuous shot

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** one steady clip of 7 to 12 s: riding, walking, drone, slow push. Not a shaky clip or a talking head.

## Steps
1. Pick the steadiest 7 to 12 s.
2. Keep one speed and one colour look for the whole film.
3. Put 4 to 7 words along the way, about one every 0.75 s, left and right in turn, clear of the subject.
4. End while the camera is still moving.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"ride.mov","in":2,"out":11,"zoom":[1,1.06]}],"text":[{"type":"title","text":"I hope","at":0.4,"until":1.8,"pos":[300,620]},{"type":"title","text":"you find","at":1.2,"until":2.6,"pos":[780,700]}]}
```

**Coded version, no footage needed:** the `editing-moves-kit` skill (code P1).

**Avoid:** any cut, more than 7 words, words across the face.

Not looked at the clips yet? Open `edit-footage` first.
