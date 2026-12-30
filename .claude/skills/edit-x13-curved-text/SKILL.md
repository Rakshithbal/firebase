---
name: edit-x13-curved-text
description: "Use when a short line with a sting in its last word; or when the user says X13 or \"Text curved round the speaker\"."
---

# X13 Text curved round the speaker

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** one person in the middle on a plain or white background, space on both sides.

## Steps
1. First half small and grey over the head.
2. Second half big and coloured below.
3. 3 words at most per curve.
4. The person stays still.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"curve","text":"You hired an","centre":[540,900],"r":420,"color":"#8a8a8a","at":0,"until":3},{"type":"curve","text":"agency","centre":[540,900],"r":430,"side":"bottom","size":170,"color":"#d3202c","at":0.8,"until":3}]}
```

**Coded version, no footage needed:** the `editing-moves-kit` skill (code X13).

**Avoid:** covering the mouth, long lines.

Not looked at the clips yet? Open `edit-footage` first.
