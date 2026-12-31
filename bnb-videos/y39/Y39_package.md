# Y39 · North facing house plan basics · package

Build: `kit3d/y39/full.html` (BNB tile style, Y09–Y19 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/northplan39.js` = a generic north-facing example plan with every prop as a 3D object: road strip on the north edge, compass, orange sun arc + sun ball that drives the key light, room blocks that rise from footprints, windows, chajjas, porch, car + gate swing, roof with a light shaft, tree, 3D boards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 274.41 s (4:34)**, end card from 271.61 s (4:31). Audio: `kit3d/y39/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y39/review/`.
Review needed: **engineer** + **architect** (orientation, shading, room placement, roof); Vaastu consultant optional for the one Vaastu line; **local authority** for front-setback items.

## Title options
1. North Facing House Plan Basics: Where Each Room Should Go
2. North Facing Plot? Plan for Light, Heat and Air (Simple Guide)
3. North Facing House Plan: Living, Kitchen, Bedrooms and 5 Tips

## Description
Your plot faces north: the road runs along the north side and your front door will most likely face it. That's a good start, but the plan still decides how the house feels. This video explains why facing matters (where the sun is through the day), where the entrance usually sits, why the soft north light suits the living room, why many families put the kitchen on the east for the morning sun, how to shade the bedrooms at the back, why the west side works best as a buffer (stairs, toilet, store), and five quick tips to keep a north-facing home bright and cool.

The layout shown is a generic example. Sun paths are described in general terms; check your own plot in the morning and the afternoon. Chajja depths, roof finishes and insulation should be decided with your architect and engineer, and anything in the front setback (gate, porch, parking, walls, trees) should be confirmed with your local authority. Vaastu is mentioned only as something many families also consider; for that, ask a Vaastu consultant and see our main entrance video.

Chapters:
0:00 Opening
0:22 Why facing matters
1:00 The entrance
1:48 The living areas
2:39 The bedrooms
3:28 Five quick tips
4:13 Summary

#NorthFacingHouse #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Why facing matters | 0:22 |
| 2 | The entrance | 1:00 |
| 3 | The living areas | 1:48 |
| 4 | The bedrooms | 2:39 |
| 5 | Five quick tips | 3:28 |
| 6 | Summary + end card | 4:13 (end card 4:31) |

## [VERIFY] list
1. [VERIFY: the sun's path through the year at North Karnataka latitudes ("leans a little towards the south for most of the year"), and which sides of a north-facing plot get direct sun — architect / engineer]
2. [VERIFY: how Vaastu tradition views a north-facing entrance and which part of the north side is preferred — Vaastu consultant] (shown only as "many families also consider · ask a consultant"; no segments or placements drawn)
3. [VERIFY: gate, porch / sit-out and parking within the front setback — local authority / engineer]
4. [VERIFY: north light being fairly even with low glare in this region; the east side as a common practical kitchen choice — architect]
5. [VERIFY: chajja sizing and shading for the south and west windows (no depth shown: "ask your architect") — architect / engineer]
6. [VERIFY: stairs, toilets, stores and utility as a west-side heat buffer — architect]
7. [VERIFY: cooler roof finishes and roof insulation options — engineer]
8. [VERIFY: trees, pergolas and front walls / railings in the setback — local authority]
No numbers appear on screen at all (no setbacks, sizes, depths, angles, temperatures or costs). The plan, its margins and the sun arc are illustrative and never measured.

## Shorts (2 cut points, 9:16 reframe)
- **Y39-A "North-facing plan basics"**: 2:00–2:04 (living at the north front, wide windows) + 2:14–2:21 (kitchen on the east, morning sun) + 2:44–2:57 (bedrooms at the back, chajjas) + 3:07–3:16 (stair, toilet, store on the west) ≈ 40 s (hook "Your plot faces north. Here's where each room goes."; keep the "ask your architect" board).
- **Y39-B "North-facing myth"**: 4:00–4:12 (myth board red → "The plan makes the home" teal) + 3:01–3:07 (hot west bedroom, red) + 3:42–3:46 (light shaft into the dark middle) ≈ 35 s (hook "North facing doesn't mean the plan won't matter."; end on "plan with your architect").

## Render (PC, RTX) — 4 equal chunks of ~68.6 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y39/full.html --from 0 --to 68.6 --frames y39f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y39/full.html --from 68.6 --to 137.2 --frames y39f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y39/full.html --from 137.2 --to 205.8 --frames y39f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y39/full.html --from 205.8 --to 274.41 --frames y39f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y39/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y39_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
