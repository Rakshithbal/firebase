---
name: edit-t3-fly-through-opening
description: "Use when the user has drone or gimbal footage going through a door, gate or window, or wants an entry shot for a place; or when the user says T3 or \"Low fast flight through an opening\"."
---

# T3 Low fast flight through an opening

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** a smooth move that passes through a door, gate or window.

## Steps
1. Begin low and outside.
2. Speed up into the opening.
3. Cut or slow down just inside so the room can be read.
4. With normal clips: push towards the door, whip, then start inside already moving forward.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"to_the_door.mov","in":0,"out":3,"speed":[1,2.5],"zoom":[1,1.5]},{"src":"inside.mov","in":0,"out":3,"join":"whip","speed":[2,1]}]}
```

**Coded version, no footage needed:** the `cinematic-3d-film` skill.

**Avoid:** stopping in the doorway, shaky speed-ups.

Not looked at the clips yet? Open `edit-footage` first.
