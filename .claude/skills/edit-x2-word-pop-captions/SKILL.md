---
name: edit-x2-word-pop-captions
description: "Use when speech should be followed without sound; or when the user says X2 or \"One-word captions\"."
---

# X2 One-word captions

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any clear speech. Uses the word times from look.py.

## Steps
1. Copy words and times from look.json, then correct every spelling by hand.
2. One bold word at a time, always in the same place.
3. Colour only the key words.
4. Below the chin, above the app text. If hands move there, lift the words with "pos".

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"words","words":[[0.1,0.4,"This"],[0.4,0.8,"farmer"]],"key":["farmer"],"at":0,"until":10}]}
```

**Avoid:** unchecked names and numbers, two words at once.

Not looked at the clips yet? Open `edit-footage` first.
