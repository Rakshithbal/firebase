---
name: edit-c2-aerial-push-to-place
description: "Use when drone or map footage has to lead to one plot, shop or event; or when the user says C2 or \"From the air down to the place\"."
---

# C2 From the air down to the place

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** drone footage or a satellite picture, high to low.

## Steps
1. Start wide for 1 s so the area is clear.
2. Push down to the place.
3. Draw its outline when the camera settles.
4. Name it once.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"drone.mov","in":0,"out":5,"zoom":[1,1.6],"zoom_at":[0.55,0.6],"zoom_ease":1}],"text":[{"type":"outline","points":[[380,820],[720,800],[760,1120],[360,1150]],"at":3,"until":5}]}
```

**Avoid:** unclear target, invented borders.

Not looked at the clips yet? Open `edit-footage` first.
