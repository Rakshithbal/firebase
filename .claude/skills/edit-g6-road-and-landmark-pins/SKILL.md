---
name: edit-g6-road-and-landmark-pins
description: "Use when location sells it: plot, shop, venue, hotel; or when the user says G6 or \"Road width and landmark pins\"."
---

# G6 Road width and landmark pins

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a high steady shot of the area.

## Steps
1. One line for the road, then 2 or 3 pins.
2. Only real places with true distances.
3. One pin per beat.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"pointer","text":"Metro 600 m","spot":[250,640],"pos":[330,420],"at":1,"until":5},{"type":"pointer","text":"Hospital","spot":[800,720],"pos":[760,480],"at":2,"until":5}]}
```

**Avoid:** pins for places not in view without saying so.

Not looked at the clips yet? Open `edit-footage` first.
