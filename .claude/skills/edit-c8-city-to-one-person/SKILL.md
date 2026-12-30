---
name: edit-c8-city-to-one-person
description: "Use when the story starts big and ends with one human being; or when the user says C8 or \"Whole city down to one person\"."
---

# C8 Whole city down to one person

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** an aerial or skyline, a street, a building, a person.

## Steps
1. One shot per level: city, street, building, person.
2. Each shorter than the last until the person.
3. Hold the person 3 s in quiet.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"city.mov","in":0,"out":2.5,"zoom":[1,1.4]},{"src":"street.mov","in":0,"out":2,"zoom":[1,1.4]},{"src":"person.mov","in":0,"out":4}]}
```

**Coded version, no footage needed:** the `cinematic-3d-film` skill.

**Avoid:** people who did not agree to be filmed, a level that does not connect.

Not looked at the clips yet? Open `edit-footage` first.
