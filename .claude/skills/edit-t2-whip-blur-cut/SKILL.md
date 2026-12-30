---
name: edit-t2-whip-blur-cut
description: "Use when two clips from different places or outfits must join with energy, or a clip ends or starts with a fast turn; or when the user says T2 or \"Whip-blur cut\"."
---

# T2 Whip-blur cut

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** clips with a fast pan at the end or start, or any two clips with a strong change. In the plan "join":"whip" makes the blur.

## Steps
1. Find a real fast pan if there is one and cut inside it.
2. Move both sides the same way.
3. 0.3 s in total.
4. At most one every 5 s.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"a.mov","in":0,"out":2.4},{"src":"b.mov","in":1,"out":3.5,"join":"whip"}]}
```

**Coded version, no footage needed:** the `editing-moves-kit` skill (code T2).

**Avoid:** opposite directions, using it on every cut.

Not looked at the clips yet? Open `edit-footage` first.
