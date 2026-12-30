---
name: edit-l5-phone-card-and-checklist
description: "Use when one clip shows several techniques, steps or features; or when the user says L5 or \"Clip in a card, checklist beside it\"."
---

# L5 Clip in a card, checklist beside it

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** one clip that contains everything on the list.

## Steps
1. Clip inside a card.
2. List beside or below it.
3. Each line ticks when that thing happens.
4. 5 to 10 lines at most.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"clip.mov","in":0,"out":9,"with":{"src":"clip.mov"},"layout":"tv","bg":"#15131c"}],"text":[{"type":"list","items":[[1,"Low light"],[3,"Slow push"],[5,"One word"]],"at":0,"until":9,"pos":[540,1330],"size":40}]}
```

**Avoid:** ticking lines at random times.

Not looked at the clips yet? Open `edit-footage` first.
