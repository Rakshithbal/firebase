---
name: edit-s1-cuts-on-the-beat
description: "Use when music leads the reel and nobody speaks; or when the user says S1 or \"Cuts and callouts on the beat\"."
---

# S1 Cuts and callouts on the beat

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** visual clips plus a song.

## Steps
1. With a song: find the beats with look.py --beats song.mp3. Without one: cut on a half-second grid (120 beats a minute), tell the user that speed, and leave the sound for the app.
2. Put the best picture on the first strong beat.
3. Cut on beats, callouts on the beats between.
4. Leave one bar with no cut before the last part.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"sound":{"music":"song.mp3","mute_footage":true}}
```

**Avoid:** cutting speech on the beat, cutting every beat for 30 s.

Not looked at the clips yet? Open `edit-footage` first.
