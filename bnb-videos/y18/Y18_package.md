# Y18 · Low budget house elevation ideas · package

Build: `kit3d/y18/full.html` (BNB tile style, Y09/Y13 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; Y04 house from `kit3d/kit/elevation.js` imported read-only + new kit `kit3d/kit/budgetelev18.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 282.35 s (4:42)**, end card from 279.55 s (4:40). Audio: `kit3d/y18/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y18/review/`.
Review needed: **engineer** (simple shapes, block screen, finishes and upkeep, skip list, waterproofing).

## Title options
1. Low Budget House Elevation Ideas That Still Look Good
2. Budget Front Elevation: Simple Shape, One Idea, Two Colours
3. Good-Looking House Front on a Small Budget (What to Do, What to Skip)

## Description
You don't need a big budget for a good-looking house front. This video covers the principles that keep elevation costs down, four budget ideas that still look good (a strong band, one deep frame, a block pattern, a small natural accent), how to use colour, finishes that don't need constant upkeep, and what to skip.

General ideas only, no prices. Costs and how each finish holds up depend on your town, your design and your builder: confirm structural and waterproofing details with your engineer before work starts.

Chapters:
0:00 Opening
0:28 Principles
1:14 Budget ideas
2:07 Colour
2:53 Low-upkeep finishes
3:40 What to skip
4:26 Summary

#HouseElevation #LowBudgetHouse #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Principles | 0:28 |
| 2 | Budget ideas | 1:14 |
| 3 | Colour | 2:07 |
| 4 | Low-upkeep finishes | 2:53 |
| 5 | What to skip | 3:40 |
| 6 | Summary + end card | 4:26 (end card 4:40) |

## [VERIFY] list
1. [VERIFY: simpler shapes / fewer corners are generally easier and cheaper to build; decoration added late is where budgets slip — engineer / contractor]
2. [VERIFY: how a block (gap) screen in the stair wall or parapet should be built and supported — engineer]
3. [VERIFY: very dark exterior colours fading faster and absorbing more heat; exterior paint + surface preparation advice — engineer / paint supplier (no brands)]
4. [VERIFY: upkeep and weathering of plain plaster + paint, textured finishes, stone/brick; fixing and sealing of stone/brick; drip edges and sloped parapet tops — engineer / supplier]
5. [VERIFY: skip-list reasons (glass heat gain on the sunny side, cladding joints letting water in, add-on decoration hard to repair); waterproofing priorities — engineer]
No prices, rates, cost percentages, brands or durability figures appear anywhere ("little extra cost", "can", "usually" only). The "EXTRA COST" board is a slider with LOW/HIGH, no numbers. The DAY ONE / TEN YEARS LATER board shows no figures.

## Shorts (2 cut points, 9:16 reframe)
- **Y18-A "Good elevation on a small budget"**: 0:31–0:46 (keep the shape simple) + 1:18–1:33 (one strong band) + 2:11–2:22 (one main colour + one accent) ≈ 40 s.
- **Y18-B "Budget elevation mistake to avoid"**: 3:50–4:07 (cladding everywhere, stuck-on decoration) + 4:16–4:25 (put the money into windows, sunshades, waterproofing; keep "confirm with your engineer") ≈ 35 s.

## Render (PC, RTX) — 4 chunks of ~71 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y18/full.html --from 0 --to 71 --frames y18f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y18/full.html --from 71 --to 142 --frames y18f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y18/full.html --from 142 --to 213 --frames y18f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y18/full.html --from 213 --to 282.35 --frames y18f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y18/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y18_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
