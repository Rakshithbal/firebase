# Before and after split: the general recipe

One picture, two states of the same thing, one line between them. The viewer trusts it because everything except the change stays still or moves together.

## What the reference does (reel 70, first 2.6 s, measured)
- Line starts in the middle, eases right to 56%, **rests 0.5 s**, slides left to 45%, returns to the middle, rests, then sweeps off to the left in about 0.35 s.
- Same subject, size and pose on both sides. Labels are small pills at one height. They fade just before the sweep, never during it.
- The moves are small; the last one is fast. That contrast makes the reveal land.

## Rules that make it work
1. **Same camera, same moment.** Film or render both sides on one camera path. Let one shared thing cross the line (birds, a hand, a car): it proves the two sides are one place.
2. **Change one idea, keep the bones.** Edges, openings and horizon must meet at the line. Colour, light and finish may change completely.
3. **Strong contrast in one glance:** grey to warm, flat to deep, messy to clear. If a still at 50/50 does not read in a second, the subject is wrong.
4. **Line:** 7 px white, soft shadow, 84 px handle at about 60% height, clear of the most important detail. Soft start and stop, no bounce.
5. **Look, look, reveal:** give "before" its turn (line to 73%), give "after" its turn (26%), come back near the middle, then sweep. Hold the finished picture for at least 2 s and let one last thing happen in it (here: the lamps come on).
6. **Labels:** two words at most each, top 300 px, attached to the line. Dark pill for before, light or brand colour for after.
7. **Sound follows the line:** each side has its own place-sound, mixed by how much of it is on screen; a glide whose loudness follows the line's speed; a tick at each stop; one low hit at the full reveal.
8. Say so when it is a computer-made example or a staged one. Never fake a "before".

## Use it
`python split_kit.py BEFORE AFTER --out name.mp4` with two videos, two photos or two frame folders.

| Need | Add |
|---|---|
| 8 to 14 s, both sides explained | `--preset story --dur 11.5` |
| 3 to 6 s hook | `--preset short --dur 5` |
| start on the problem, reveal later | `--preset tease --dur 7` |
| two photos taken by hand | `--align --push 1.06` |
| tall subject, line moves up and down | `--turn` |
| own words and colour | `--labels Raw Graded --accent "#FFC860"` |
| real sound of each side | `--before-sound a.mp4 --after-sound b.mp4` |
| look at frames first | `--stills 0,2,4` |

`--align` stops with a message if the pictures share too little. It cannot fix a photo taken from a different place: stand on the same spot, same height, same lens.

## Subjects it suits
Plot to house, bare room to furnished, plan to built, raw to graded video, sketch to render, dirty to clean, old logo to new, summer to monsoon.

## For 3D scenes
Use `../js/film.js` as the pattern: `renderAt(t, sub, side)`. Camera, lens samples, clouds and birds read only `t`; only materials, light and visible parts read `side`. Render each side to its own folder, then join. The line can then be re-timed without rendering again.
