---
name: edit-x6-count-up-counter
description: "Use when there is one true number people should remember; or when the user says X6 or \"Number that counts up\"."
---

# X6 Number that counts up

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** footage that shows many, big, long or expensive.

## Steps
1. Only a true, checked number.
2. Count for 1.5 to 2 s, then stop hard.
3. Change colour at the stop.
4. Put the unit under it.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"count","from":0,"to":6000,"label":"trees planted","at":2,"until":6,"seconds":2}]}
```

**Coded version, no footage needed:** the `text-in-scene-kit` skill.

**Avoid:** invented numbers, three counters in one reel.

Not looked at the clips yet? Open `edit-footage` first.
