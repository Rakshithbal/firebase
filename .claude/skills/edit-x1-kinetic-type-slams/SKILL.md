---
name: edit-x1-kinetic-type-slams
description: "Use when a short, punchy line is spoken with energy, or the reel is a 5 to 10 s intro; or when the user says X1 or \"Big words slam in around the speaker\"."
---

# X1 Big words slam in around the speaker

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a talking clip on a plain background with space above the head.

## Steps
1. One word block about every 0.7 s, on the spoken word.
2. 2 or 3 sizes, one accent colour.
3. Clear everything before the next sentence.
4. A low hit per block.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"slam","blocks":[[0.2,"STOP",150],[0.8,"PAYING",130],[1.4,"TWICE",200,"#ffd400"]],"at":0,"until":2.6}]}
```

**Avoid:** long sentences, words over the face.

Not looked at the clips yet? Open `edit-footage` first.
