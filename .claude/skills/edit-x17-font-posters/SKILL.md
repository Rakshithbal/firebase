---
name: edit-x17-font-posters
description: "Use when a list where every item has its own mood; or when the user says X17 or \"Each word in its own poster\"."
---

# X17 Each word in its own poster

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** no footage needed, or one short clip per word.

## Steps
1. New colours and letters for every poster.
2. Hard cut about every 1.5 s.
3. One small movement each.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"seconds":1.5,"bg":"#6d0f1f"},{"seconds":1.5,"bg":"#1226c9"}],"text":[{"type":"card","text":"Velvet","font":"serif","size":210,"bg":"#6d0f1f","at":0,"until":1.5},{"type":"card","text":"POP","font":"tall","size":420,"bg":"#1226c9","at":1.5,"until":3}]}
```

**Coded version, no footage needed:** the `editing-moves-kit` skill (code X17).

**Avoid:** the same layout twice, fades.

Not looked at the clips yet? Open `edit-footage` first.
