---
name: edit-g7-floor-labels
description: "Use when a building or shelf has levels with different uses; or when the user says G7 or \"Label on every floor\"."
---

# G7 Label on every floor

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a front shot, locked or slowly rising.

## Steps
1. Bottom to top, one per beat.
2. Same width boxes.
3. Leave all of them on at the end.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"pointer","text":"Ground: shops","spot":[560,1180],"pos":[250,1180],"at":1,"until":6},{"type":"pointer","text":"First: clinic","spot":[560,980],"pos":[250,980],"at":1.6,"until":6}]}
```

**Avoid:** wrong floor names, a tilted building.

Not looked at the clips yet? Open `edit-footage` first.
