---
name: edit-x8-full-screen-card
description: "Use when a new part starts, or people leave in the middle; or when the user says X8 or \"Full-screen colour card\"."
---

# X8 Full-screen colour card

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any edit over 20 s.

## Steps
1. One to three words, one colour.
2. 0.5 to 1 s.
3. At each chapter, or once at about half way.
4. A hit on arrival.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"seconds":0.8,"bg":"#1a1033"}],"text":[{"type":"card","text":"THE PART\nNOBODY DOES","bg":"#1a1033","accent":"#ffd400","at":0,"until":0.8}]}
```

**Avoid:** long text, a card every 3 s.

Not looked at the clips yet? Open `edit-footage` first.
