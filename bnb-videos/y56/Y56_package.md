# Y56 · 30x30 house plan — best layout ideas · package

Build: `kit3d/y56/full.html` (BNB tile style, Y45 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/square56.js` = `house.js` + a generic 30×30 pinwheel 2BHK (four corner rooms around a compact core) + every prop as a 3D object: resizable setback strips and buildable area, a second road for the corner plot, long-plot bands and a corridor ghost, four corner quarters + centre, the core (stair, stacked bath block, duct with "air out" arrow), walking arrows, light-source and breeze arrows, high window strip, dark core, skylight with light fall, G+1 ghost with the stair core rising through it, glowing columns, movable room blocks, living-window marker, sliding car gate, car/scooters, covered-parking bay, 3D boards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 267.95 s (4:28)**, end card from 265.15 s (4:25). Audio: `kit3d/y56/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y56/review/`.
Review needed: **engineer** (buildable area, duct/exhaust, 2BHK fit, skylight, structure for a future floor, car in the front setback) and **local authority** points (setbacks incl. corner plots, openings facing a side neighbour, floors allowed, covered parking and built-up area).

## Title options
1. 30x30 House Plan: Best Layout Ideas for a Square Plot
2. 30x30 Plot: Plan in Quarters, Not Bands — Layout, Light, Parking and 5 Mistakes
3. Building on a 30x30 Plot? Don't Use a Long-Plot Plan

## Description
Thirty by thirty is a square plot, and a square needs its own plan. Most house plans run from the road to the back, but on a square that leaves you with corridors and dark rooms. This video walks through what's left after the setbacks (and which sides are open to a road or a neighbour, including corner plots), planning in quarters around a compact core (stair and bathrooms in the middle, with a duct or exhaust to the outside), giving the bright corners to the rooms you live in, getting light and a cross-breeze from two sides, high windows facing a neighbour, a skylight over a core dining, a square footprint that stacks well for a future floor, parking the car in one front corner, and five common mistakes.

The layouts shown are generic examples. Setbacks (including on corner plots), openings in walls facing a neighbour, the number of floors allowed and covered parking inside the house depend on your local rules: check them with your local authority. The structure, ducts, skylights and any future floor must be designed and confirmed by your engineer.

Chapters:
0:00 Opening
0:24 Plot and setbacks
1:07 Layout
2:05 Light
2:56 Parking
3:35 Five mistakes
4:02 Summary

#30x30HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:24 |
| 2 | Layout | 1:07 |
| 3 | Light | 2:05 |
| 4 | Parking | 2:56 |
| 5 | Five mistakes | 3:35 |
| 6 | Summary + end card | 4:02 (end card 4:25) |

## [VERIFY] list
1. [VERIFY: setbacks for a 30x30 plot, and whether a corner plot must leave space along both road sides — local authority / engineer]
2. [VERIFY: bathroom ducts or exhaust from the core to the outside — engineer]
3. [VERIFY: whether a 2BHK fits the buildable area after setbacks — engineer]
4. [VERIFY: openings (high windows) in walls facing a close side neighbour — local authority / engineer]
5. [VERIFY: skylight or high opening over a dining in the core — engineer]
6. [VERIFY: foundation and columns designed for a future floor; floors allowed; a separate entry to the upper floor — engineer / local authority]
7. [VERIFY: whether a car fits the front setback of a 30x30 plot beside the entrance path — engineer] (the car model is scaled down so it fits the illustrative front strip; it is not a size statement)
8. [VERIFY: covered parking inside the house and how it counts towards built-up area — local authority]
No setbacks, coverage, room sizes, duct sizes, floor limits, costs or numbers appear on screen (only "30 ft / 30 ft" and "30×30" for the plot itself). The plan's margins and the "slightly wide rectangle" buildable area are illustrative and never labelled.

## Shorts (2 cut points, 9:16 reframe)
- **Y56-A "30x30 plot layout idea"**: 1:07–1:54 trimmed to ≈ 40 s (hook "A square plot isn't a short long plot." → bands split into four corners + a centre → core rises with stair, bath block and duct → corner rooms with windows on two sides, labels Living / Kitchen / Bed 1 / Bed 2).
- **Y56-B "Square plot mistake"**: 2:31–2:38 (the dark centre, a red living block slides to its corner) + 3:38–3:46 (mistakes 1–2: bands + corridor → quarters; living in the centre → corner) + 1:53–2:04 (short walks from the core, the long corridor flashes red; keep the "check with your engineer" board) ≈ 35 s (hook "The worst spot for your living room is the middle.").

## Render (PC, RTX) — 4 equal chunks of ~67 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y56/full.html --from 0 --to 66.99 --frames y56f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y56/full.html --from 66.99 --to 133.98 --frames y56f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y56/full.html --from 133.98 --to 200.96 --frames y56f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y56/full.html --from 200.96 --to 267.95 --frames y56f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y56/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y56_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
