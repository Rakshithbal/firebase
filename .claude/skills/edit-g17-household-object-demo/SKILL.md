---
name: edit-g17-household-object-demo
description: "Use when a hard idea can be shown with a hose, balloon, sponge or plate; or when the user says G17 or \"Explain it with a household object\"."
---

# G17 Explain it with a household object

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a real demo filmed at home plus the real thing.

## Steps
1. Demo first, by hand.
2. Say what matches what.
3. Then the real, big version.
4. Return to the demo for the last line.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"sponge_demo.mov","in":0,"out":5},{"src":"real_wall.mov","in":0,"out":5}]}
```

**Avoid:** a comparison that is wrong, dangerous demos.

Not looked at the clips yet? Open `edit-footage` first.
