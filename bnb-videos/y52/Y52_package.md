# Y52 · How to read a house floor plan (naksha) · package

Build: `kit3d/y52/full.html` (BNB tile style, Y09–Y15/Y28/Y45 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/naksha52.js` = a big 3D SAMPLE PLAN sheet on the 30×40 tile whose printed lines lift into walls, drawn and built from one generic plan: double-line walls (outer thicker), columns, doors on hinges with 3D swing arcs, window panes, a sliding door + arrow, a stair with an UP arrow, bath and kitchen fittings, a dashed loft that lifts into a slab, a section mark A–A with a cut-away, an entrance step + level marker, 3D dimension bars (blank values), a chain that merges into the overall bar, room sizes inside vs centre line, a setback line + footprint, furniture drop-ins, a standing north arrow + a plot model, a phone card with a ruler, and 3D boards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 291.17 s (4:51)**, end card from 288.37 s (4:48). Audio: `kit3d/y52/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y52/review/`.
Review needed: **engineer** (scale conventions, wall/column/opening/symbol conventions, load-bearing walls, room-size dimensioning, stair headroom) and **local authority** (changes to an approved plan).

## Title options
1. How to Read a House Floor Plan (Naksha): Lines, Symbols and Checks
2. Naksha Reading for Beginners: Scale, Walls, Doors, Symbols and Dimensions
3. Before You Approve Your House Plan: How to Read It in 5 Steps

## Description
A house plan, or naksha, is the most important drawing you'll approve, and many families sign it after a quick look. This video shows how to read one, step by step, on a sample plan: the title block and the revision, the north arrow, the scale (and why you shouldn't measure a printout or a phone photo with a ruler), walls and openings (double lines, columns, door arcs, window lines, sliding doors, and the door and window list), the symbols inside the rooms (stairs, bathroom and kitchen fittings, dashed lines, section marks, level marks, the legend), dimensions (units, clear size vs centre line, checking the chain), and the checks to make before you approve: a walk-through of a normal day, furniture, door swings, windows and ventilators, stair headroom, north and plot size, and getting later changes as a revised drawing in writing.

The plan shown is a generic sample for learning. Drawing styles and symbols vary from office to office, so read the plan's own legend first. Which walls carry load, stair headroom and anything structural must be confirmed by your engineer. Some changes to an approved plan may need permission from your local authority.

Chapters:
0:00 Opening
0:27 Scale
1:12 Walls and openings
2:06 Symbols
2:58 Dimensions
3:42 Checks before you approve
4:34 Summary

#HousePlan #Naksha #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Scale (title block, north arrow, scale) | 0:27 |
| 2 | Walls and openings | 1:12 |
| 3 | Symbols | 2:06 |
| 4 | Dimensions | 2:58 |
| 5 | Checks before you approve | 3:42 |
| 6 | Summary + end card | 4:34 (end card 4:48) |

## [VERIFY] list
1. [VERIFY: how scales are usually shown on residential plans (written scale and/or a scale bar) — engineer]
2. [VERIFY: common wall, column, door, window and sliding-door drawing conventions; that load-bearing walls can't always be read from the plan — engineer]
3. [VERIFY: stair, fixture, dashed-line, section-mark and level-mark conventions; electrical and plumbing points usually on separate drawings — engineer]
4. [VERIFY: how room sizes are usually dimensioned (clear inside vs to the wall centres) and how to check the chain — engineer]
5. [VERIFY: stair headroom wording ("ask your engineer about headroom under beams and landings") — engineer]
6. [VERIFY: that some changes to an approved plan may need permission — local authority]
No sizes, scales, scale ratios, wall thicknesses, door/window dimensions, setbacks or any numbers appear on screen: dimension values are blurred blank pills, room sizes read "W × L", the scale bar has no figures, the setback line is illustrative and never sized. The sample plan's codes (D1…, W1…, V1, SD1) are labels, not sizes.
Voice note: the section mark is read as "A A" in the draft VO (caption shows "A A"); in the final voice it can be read "A–A".

## Shorts (2 cut points, 9:16 reframe)
- **Y52-A "Read a floor plan in 40 seconds"**: 1:13–1:51 trimmed + 2:22–2:30 ≈ 40 s (hook "Lines, arcs and dashes: here's what they mean." → walls as double lines (1:13–1:23) → door arc and swing (1:34–1:41) → window lines and sliding door (1:41–1:51) → dashed = something above (2:22–2:30); close on 1:07–1:11 "trust the written dimensions").
- **Y52-B "Plan detail most people miss"**: 3:51–4:06 (furniture drawn in, wardrobe with no free wall, window shifts; two doors hit, one flips) + 4:21–4:32 (revised drawing in writing, checks board) ≈ 30–35 s (hook "Two doors, one corner.").

## Render (PC, RTX) — 4 equal chunks of ~72.8 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y52/full.html --from 0 --to 72.79 --frames y52f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y52/full.html --from 72.79 --to 145.59 --frames y52f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y52/full.html --from 145.59 --to 218.38 --frames y52f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y52/full.html --from 218.38 --to 291.17 --frames y52f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y52/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y52_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
