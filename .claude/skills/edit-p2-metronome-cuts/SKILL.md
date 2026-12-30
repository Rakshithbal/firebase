---
name: edit-p2-metronome-cuts
description: "Use when there are 8 or more short, strong clips and a song with a clear beat, and energy matters more than explanation; or when the user says P2 or \"Metronome cuts, one a second\"."
---

# P2 Metronome cuts, one a second

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** many clips that each read in under a second: food, outfits, products, party. Not speech.

## Steps
1. Find the beat with look.py --beats song.mp3.
2. Cut every shot to 1 or 2 beats.
3. Strongest picture first, second strongest last.
4. A white flash on every 4th cut only.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"src":"a.mov","in":1.0,"out":1.5},{"src":"b.mov","in":3.2,"out":3.7,"join":"flash"}],"sound":{"music":"song.mp3","mute_footage":true}}
```

**Avoid:** more than 3 flashes a second, using it to explain something.

Not looked at the clips yet? Open `edit-footage` first.
