# Y40 · Elevation designs for 30x40 house · package

Build: `kit3d/y40/full.html` (BNB tile style, Y09/Y13 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/elev40.js` with its own standard 30x40 G+1 house: stair tower, balcony that projects / recesses / mixes, proportion bands, accent swatch slabs, colour chips, street row of identical boxes, 3D boards and budget stacks; `rain` imported read-only from `kit3d/kit/elevation.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 294.71 s (4:55)**, end card from 291.91 s (4:52). Audio: `kit3d/y40/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y40/review/` (+ `y40_contact_sheet.jpg`).
Review needed: **engineer** (stair tower above the parapet, cantilever balcony, railing safety, cladding fixing, parapet waterproofing) and **local authority** (projection over the setback, any height rule).
Angle vs Y18 / Y30 / Y04: Y18 = low-budget ideas and the skip list; Y30 = small / narrow fronts, hiding clutter, shade on a narrow face; Y04 = modern styles. Y40 = the **standard 30x40 G+1 front**: bands, one vertical, balcony types, material placement, colour by band, where elevation money goes. Links to Y18 once (ch4) and Y30 once (ch5).

## Title options
1. Elevation Designs for a 30x40 House (G+1 Front, Composed Not Collected)
2. 30x40 House Elevation: Bands, Balconies, Materials and Colour
3. How to Design a 30x40 G+1 Front That Doesn't Look Like a Box

## Description
Thirty by forty, ground plus one: one of the most common houses on any new street, and many of them end up looking the same, or busy, with every idea from every photo stuck on one front. This video shows how to compose this exact house: three proportion bands (base, body, top), one strong vertical, a balcony type chosen with care (projecting, recessed or a mix), accent materials placed where they have a job, colour that follows the bands, and where the elevation money really goes in a G+1.

General ideas only: no sizes, no prices, no brands. Balcony structure, railings, cladding fixing and anything projecting over the setback depend on your house and your local rules: take these ideas to your engineer before the drawings are final.

Chapters:
0:00 Opening
0:23 Proportions
1:15 Balconies
2:15 Materials
3:09 Colour
3:50 Budget
4:35 Summary

#HouseElevation #30x40House #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Proportions | 0:23 |
| 2 | Balconies | 1:15 |
| 3 | Materials | 2:15 |
| 4 | Colour | 3:09 |
| 5 | Budget | 3:50 |
| 6 | Summary + end card | 4:35 (end card 4:52) |

## [VERIFY] list
1. [VERIFY: whether the stair headroom structure can rise above the parapet, and any height rule for it — engineer / local authority]
2. [VERIFY: cantilever balcony design ("a slab held only at one end, designed by your engineer") — engineer]
3. [VERIFY: how far a balcony or anything else can project over the setback ("controlled by local rules") — local authority]
4. [VERIFY: railing safety and height, especially for children — engineer / local rules]
5. [VERIFY: fixing of stone / heavy cladding on the upper floor; how accent finishes weather (harder finish on the base, delicate finish inside a recess) — engineer / supplier, no brands]
6. [VERIFY: exterior colours usually look lighter outdoors than on a chart; a deeper base shade hiding dust — paint supplier / engineer, no brands]
7. [VERIFY: late balcony / projection / raised-tower changes meaning redesign or rework ("broken concrete"); parapet waterproofing and drip edges as first priorities — engineer]
The only number on screen is the plot size (30×40). No balcony depths, projection limits, setback distances, railing heights, sunshade depths, prices, cost figures, brands or durability figures appear anywhere. The setback is shown as a teal line/curtain with "setback: check local rules" (no distance); the budget stacks show only the order 1–3 (protect · one accent · decoration); the drawings board shows unlabelled sketches.

## Shorts (2 cut points, 9:16 reframe)
- **Y40-A "30x40 elevation ideas"** (hook: "Most 30x40 houses look like boxes. Here's the fix." as an on-screen line): 0:23–0:34 (almost as tall as wide, looks like a box) + 0:34–0:48 (three bands: base, body, top) + 0:52–0:57 (one strong vertical, often the staircase) + 1:04–1:14 (decide which side leads, balcony to one side) ≈ 39 s.
- **Y40-B "30x40 elevation mistake"** (hook: "Four materials on one front?"): 2:56–3:02 (three or four materials fighting each other look cheap, red version) + 2:20–2:33 (one main finish, one or two accents, stone on the base) + 2:43–2:55 (accents where they have a job) ≈ 31 s; optionally end on 3:02–3:08 (ask your engineer how it's fixed) for ≈ 37 s.

## Render (PC, RTX) — 4 chunks of ~74 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y40/full.html --from 0 --to 73.68 --frames y40f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y40/full.html --from 73.68 --to 147.36 --frames y40f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y40/full.html --from 147.36 --to 221.04 --frames y40f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y40/full.html --from 221.04 --to 294.71 --frames y40f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y40/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y40_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
