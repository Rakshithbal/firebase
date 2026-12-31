# Y30 · Small house front elevation ideas · package

Build: `kit3d/y30/full.html` (BNB tile style, Y09/Y13 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/smallelev30.js` with its own narrow G+1 house between two taller plain neighbour blocks; `rain` / `runoff` imported read-only from `kit3d/kit/elevation.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 299.74 s (4:59)**, end card from 296.94 s (4:56). Audio: `kit3d/y30/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y30/review/` (15 stills + `y30_contact_sheet.jpg`).
Review needed: **engineer** (raised parapet / tank screen, pipe duct, window and lintel sizes, fins and slatted screens, sunshade depth, sloped tops and drip edges, plinth band, parapet waterproofing).
Angle vs Y18: Y18 = low-budget ideas, colour, skip list on a wide G+1 front; Y30 = a **narrow** front (gate + parking ground floor, stair tower as the vertical), proportions, hiding clutter and climate (sun, heat, rain). Y18 is linked once (ch5).

## Title options
1. Small House Front Elevation Ideas (Narrow Plot, Calm and Cool)
2. Narrow House Elevation: One Vertical, One Horizontal, Clutter Hidden
3. Make a Small House Front Look Bigger and Stay Cooler

## Description
On a narrow plot, the front of your house is small: a gate, a car and a staircase share the same few feet, and then the tank, the pipes and the meter box land on top. This video shows how a small front can still look calm, even bigger than it is, and stay cooler in the heat: three principles (fewer pieces, one strong vertical and one strong horizontal, windows lined up), five ideas (hide the clutter, recess the entrance, one frame, fewer larger openings, plan the gate with the house), shade for strong sun and monsoon rain, finishes for a front close to the road, and where to spend first.

General ideas only: no sizes, no prices, no brands. Parapet and screen loads, window and lintel sizes, sunshade depth, fins, drip edges and finishes depend on your house and your town: confirm them with your engineer before the drawings are final.

Chapters:
0:00 Opening
0:22 Principles
1:19 Ideas
2:18 Shade
3:19 Finishes
3:59 Budget
4:42 Summary

#HouseElevation #SmallHouseDesign #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Principles | 0:22 |
| 2 | Ideas | 1:19 |
| 3 | Shade | 2:18 |
| 4 | Finishes | 3:19 |
| 5 | Budget | 3:59 |
| 6 | Summary + end card | 4:42 (end card 4:56) |

## [VERIFY] list
1. [VERIFY: raised parapet or screen around a roof tank — load and wind on the parapet / screen — engineer]
2. [VERIFY: window and lintel sizes on a narrow front ("fewer, larger openings") — engineer]
3. [VERIFY: rainwater / drain pipes in a covered side duct, and access for repair — engineer]
4. [VERIFY: sun direction and heat on east vs west fronts in North Karnataka; vertical fins and slatted screens blocking low sun while letting air through — engineer / architect]
5. [VERIFY: sunshade depth per side of the house; sloped ledge tops and drip edges under sunshades — engineer]
6. [VERIFY: plinth-band finishes near the road (harder, easy to wash); how each finish weathers in the town — engineer / supplier, no brands]
7. [VERIFY: tank screens, pipe ducts and meter recesses costing less when planned with the house than when added later — engineer / contractor]
8. [VERIFY: waterproofing priorities at the parapet — engineer]
No sizes, frontage widths, sunshade depths, fin sizes, temperatures, prices, cost figures, brands or durability figures appear anywhere. The priority stacks show only the order 1–4; the "planned with the house / added later" board shows drawings, no numbers. Structural, shade and finish points on screen say "if your engineer agrees", "ask your engineer" or "confirm details with your engineer".

## Shorts (2 cut points, 9:16 reframe)
- **Y30-A "Small house, good elevation"**: 0:11–0:17 (hook: a small front can still look calm, even bigger) + 0:41–1:06 (one vertical + one horizontal, windows lined up, one calm surface) + 1:33–1:43 (pipes to a side duct, meter in a recess) ≈ 41 s.
- **Y30-B "Small elevation mistake"**: 0:07–0:11 (hook: the tank, the pipes and the meter box land on top) + 1:21–1:43 (the tank is the first thing people see → raised parapet or screen "if your engineer agrees", side duct, meter recess) ≈ 26 s; optionally end on 4:42–4:56 (summary line) for ≈ 35 s.

## Render (PC, RTX) — 4 chunks of ~75 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y30/full.html --from 0 --to 75 --frames y30f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y30/full.html --from 75 --to 150 --frames y30f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y30/full.html --from 150 --to 225 --frames y30f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y30/full.html --from 225 --to 299.74 --frames y30f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y30/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y30_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
