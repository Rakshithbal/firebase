---
name: edit-p8-countdown-to-chorus
description: "Use when there is one big moment such as a chorus, opening, launch or reveal, and quieter footage before it; or when the user says P8 or \"Countdown to the big moment\"."
---

# P8 Countdown to the big moment

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** 5 to 13 s of build-up plus one clip with a clear explosion of colour or people.

## Steps
1. Put the big moment exactly on the drop of the song.
2. Show a visible number falling to zero over the build-up.
3. Grey or darker look before, full colour after.
4. Everything arrives in one frame.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"wait.mov","in":0,"out":5,"grade":"grey"},{"src":"party.mov","in":2,"out":7,"join":"flash","grade":"warm"}],"text":[{"type":"clock","from":5,"to":1,"at":0,"until":5}]}
```

**Avoid:** a false start, more than one peak.

Not looked at the clips yet? Open `edit-footage` first.
