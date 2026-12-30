---
name: edit-s2-pops-and-hits
description: "Use when graphics or labels appear under a voice; or when the user says S2 or \"Small sounds on cuts and labels\"."
---

# S2 Small sounds on cuts and labels

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any edit with text or labels. reel.py adds these by itself.

## Steps
1. A soft pop per label, a hit per reveal, a whoosh per fast turn.
2. Clearly under the voice.
3. The same sound for the same thing.
4. Silence before the biggest one.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"sound":{"auto_fx":true,"fx":[[3.2,"hit",0.5]]}}
```

**Avoid:** a sound on every cut, cartoon sounds in a serious reel.

Not looked at the clips yet? Open `edit-footage` first.
