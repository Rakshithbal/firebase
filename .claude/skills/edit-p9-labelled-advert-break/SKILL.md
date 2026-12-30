---
name: edit-p9-labelled-advert-break
description: "Use when a story reel needs a brand or sponsor moment, or the user says advert break, snack break or story returns in; or when the user says P9 or \"Labelled advert break with a timer\"."
---

# P9 Labelled advert break with a timer

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a story with one open question, plus 4 to 8 s of advert footage.

## Steps
1. Stop on the most curious moment.
2. Say openly that it is a break and count the real seconds.
3. Bright short advert.
4. Return to the same frame and answer.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"story.mov","in":0,"out":9},{"src":"advert.mov","in":0,"out":6,"grade":"bright"},{"src":"story.mov","in":9,"out":16}],"text":[{"type":"clock","from":6,"to":1,"label":"Advert. Story returns in","at":9,"until":15,"size":110,"pos":[540,330]}]}
```

**Coded version, no footage needed:** the `labelled-advert-break` skill.

**Avoid:** hiding that it is an advert, a false countdown, over 8 s in a short reel.

Not looked at the clips yet? Open `edit-footage` first.
