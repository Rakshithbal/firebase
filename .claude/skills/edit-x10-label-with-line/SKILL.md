---
name: edit-x10-label-with-line
description: "Use when parts of a thing must be named; or when the user says X10 or \"Label joined to a part by a line\"."
---

# X10 Label joined to a part by a line

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** steady or locked shots where the part stays in one place.

## Steps
1. Dot on the part, line, then label.
2. One at a time in the order they are named.
3. Same side when possible.
4. Remove it before the camera moves.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"pointer","text":"135 degree hook","spot":[620,980],"pos":[340,620],"at":2,"until":5}]}
```

**Avoid:** labels on a moving camera without tracking, wrong names.

Not looked at the clips yet? Open `edit-footage` first.
