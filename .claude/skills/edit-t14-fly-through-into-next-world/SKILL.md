---
name: edit-t14-fly-through-into-next-world
description: "Use when scenes should join by flying through a door, window, gate, ring or screen; or when the user says T14 or \"Fly through an object into the next world\"."
---

# T14 Fly through an object into the next world

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** clips that push towards an opening, and next clips that start with forward movement.

## Steps
1. Aim at an opening from the start.
2. Go through while accelerating.
3. The next world is already moving the same way.
4. Something new every 2 to 4 s.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"to_gate.mov","in":0,"out":3,"zoom":[1,1.6],"speed":[1,2]},{"src":"next_world.mov","in":0,"out":3,"join":"whip"}]}
```

**Coded version, no footage needed:** the `film-toy-fly-through` skill.

**Avoid:** stopping at the opening, a visible cut edge.

Not looked at the clips yet? Open `edit-footage` first.
