---
name: edit-g19-story-meter
description: "Use when something fills and empties: battery, water, money, patience; or when the user says G19 or \"Small meter that follows the story\"."
---

# G19 Small meter that follows the story

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any story with ups and downs.

## Steps
1. Small, in one corner or on top.
2. Moves only when the story does.
3. Red when low.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"bar","text":"Water in the tank","keys":[[0,1],[4,0.4],[8,0.1],[10,1]],"at":0,"until":12}]}
```

**Avoid:** a meter without a meaning.

Not looked at the clips yet? Open `edit-footage` first.
