---
name: edit-c1-hero-object-centred
description: "Use when the footage is one product, dish, tool or part; or when the user says C1 or \"One object in the centre, slow push\"."
---

# C1 One object in the centre, slow push

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a steady shot of one object with a plain background.

## Steps
1. Object in the middle third for the whole reel.
2. Push in 10 to 25% slowly.
3. Labels appear around it one by one.
4. Never cut away before the last label.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"product.mov","in":0,"out":7,"zoom":[1,1.22],"zoom_ease":1}],"text":[{"type":"pointer","text":"hand-cut","spot":[620,980],"pos":[330,560],"at":1,"until":6}]}
```

**Avoid:** busy backgrounds, labels over the object.

Not looked at the clips yet? Open `edit-footage` first.
