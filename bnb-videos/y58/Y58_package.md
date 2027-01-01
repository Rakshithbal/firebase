# Y58 · 40x40 house plan — best layout ideas · package

Build: `kit3d/y58/full.html` (BNB tile style, Y09–Y15/Y28/Y38 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plan58.js` = `house.js` + one generic single-floor courtyard house on a 40×40 plot, a four-block massing that morphs between block / L / U, and every prop as a 3D object; the tile is adapted to the 40×40 plot). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 283.43 s (4:43)**, end card from 280.63 s (4:40). Audio: `kit3d/y58/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y58/review/` (13 stills + `y58_contact_sheet.jpg`).
Review needed: **engineer** (layout shapes, three bedrooms on one floor, bathroom grouping, courtyard drainage, structure for a future room/floor, two cars in the front) and **local authority** points (setbacks, ground coverage, floors allowed, covered porch / built-up area, what's allowed in the front setback).

## Title options
1. 40x40 House Plan: Best Layout Ideas (Block, L or Courtyard?)
2. 40x40 Plot: Wrap Your Home Around a Courtyard or Garden
3. Building on a 40x40 Plot? Don't Waste Your Open Space

## Description
Forty by forty is a square plot, and a roomy one: as wide at the front as it is deep. That shape lets you do something a narrow plot can't — wrap the house around open space and live on one floor with green in view. This video walks through setbacks on a square plot (and why a thin ring of open land on all four sides is hard to use), the three common layout shapes (a compact block, an L around a corner garden, a U or rooms around a central courtyard) and a clear room order, the open space as "rooms without a roof" (courtyard light and air, rainwater and drainage, a side garden, a path all round, shade, space kept for later), parking for two cars and the gate, and five common mistakes.

The layouts shown are generic examples. Setbacks, ground coverage, the number of floors allowed, what's allowed in the front setback and whether a covered porch counts toward built-up area depend on your local rules: check them with your local authority. Room fit, courtyard slope and drainage, structure for any future room or floor, and parking must be worked out and confirmed by your engineer.

Chapters:
0:00 Opening
0:24 Plot and setbacks
1:05 The layout
2:04 Open space
3:01 Parking for two
3:47 Five mistakes
4:21 Summary

#40x40HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:24 |
| 2 | The layout (block · L · U) | 1:05 |
| 3 | Open space | 2:04 |
| 4 | Parking for two | 3:01 |
| 5 | Five mistakes | 3:47 |
| 6 | Summary + end card | 4:21 (end card 4:40) |

## [VERIFY] list
1. [VERIFY: setbacks and ground coverage for a 40x40 plot in North Karnataka towns — local authority / engineer]
2. [VERIFY: whether a three-bedroom single floor fits the buildable area after setbacks — engineer] (shown only as the board "three bedrooms? test it on paper with your engineer")
3. [VERIFY: bathroom grouping wording ("share wet walls and drain lines") — engineer]
4. [VERIFY: courtyard effect on light and warm air; which side needs shade on a given plot — engineer / architect]
5. [VERIFY: courtyard floor slope and drainage design — engineer] (slope shown as a slight tilt, no gradient)
6. [VERIFY: structure designed for a future room or upper floor — engineer; number of floors allowed — local authority]
7. [VERIFY: whether two cars fit in the front setback of a 40x40 plot — engineer]
8. [VERIFY: whether a covered car porch counts toward built-up area, and what's allowed in the front setback (gates, porch) — local authority]
9. [VERIFY: services wording in mistake five ("grouped on one wet wall") — engineer]
No setbacks, room sizes, coverage, courtyard sizes, floor limits, costs or numbers appear on screen (only "40 ft / 40 ft" and "40×40" for the plot itself). The plan's margins are illustrative and never labelled.

## Shorts (2 cut points, 9:16 reframe)
- **Y58-A "40x40 plot layout idea"**: 1:19–1:37 (S2_2–S2_3: the block morphs into an L with a corner garden and glowing faces, then a U around a teal courtyard: "light and air from the inside · private from the road") + 2:10–2:18 (S3_2: roof on, sun shaft into the courtyard, "keep it open to the sky") + 1:55–2:03 ("test it on paper with your engineer") ≈ 35–40 s (hook "A square plot can do what a narrow one can't.").
- **Y58-B "40x40 mistake"**: 0:36–0:48 (S1_2: full-cover block, the thin ring flashes red, "hard to use") + 0:49–1:04 (S1_3–S1_4: "inside the line you don't have to build on every foot" → the thin strips gather into one garden piece) + 3:50–3:57 (mistake one, red → teal) ≈ 30–35 s (hook "Open space on all four sides, and none of it usable.").

## Render (PC, RTX) — 4 equal chunks of ~70.86 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y58/full.html --from 0 --to 70.86 --frames y58f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y58/full.html --from 70.86 --to 141.72 --frames y58f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y58/full.html --from 141.72 --to 212.57 --frames y58f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y58/full.html --from 212.57 --to 283.43 --frames y58f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y58/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y58_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
