# Y38 · 40x60 house plan — best layout ideas · package

Build: `kit3d/y38/full.html` (BNB tile style, Y09–Y15/Y28 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plan38.js` = `house.js` + two generic 40×60 layouts on one plot — A: a wide single-floor spread, B: a duplex on a smaller footprint — and every prop as a 3D object; the tile is adapted to the 40×60 plot and a second tile slides in for the single-floor-vs-duplex split view). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 293.17 s (4:53)**, end card from 290.37 s (4:50). Audio: `kit3d/y38/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y38/review/` (15 stills + `y38_contact_sheet.jpg`).
Review needed: **engineer** (layouts, spread vs compact foundation/roof, structure for an added floor, tree distance, parking, rainwater) and **local authority** points (setbacks, ground coverage, total built area, floors allowed, parking in the front setback, rainwater rules).

## Title options
1. 40x60 House Plan: Best Layout Ideas (One Floor or Duplex?)
2. 40x60 Plot: Single Floor vs Duplex, Open Space and 5 Mistakes
3. Building on a 40x60 Plot? Don't Waste the Extra Space

## Description
Forty by sixty is a generous plot: big enough for a spacious home on one floor, or a duplex with a real garden. But more space also means more ways to waste it. This video walks through how setbacks shape the plot (and why the wide 40 ft front lets rooms sit side by side), the single-floor option (easy living, but plan for the dark middle and the long walks), the duplex option (the staircase as the hinge, shared rooms below, bedrooms and a family lounge above, stacked bathrooms, a structure planned for any future floor), how to give the open ground real jobs (garden and sit-out, utility yard, trees kept clear of the house, parking measured with the doors open, rainwater), and five common mistakes.

The layouts shown are generic examples. Setbacks, ground coverage, total built area, the number of floors allowed, parking in the front setback and rainwater requirements depend on your local rules: check them with your local authority. Structural design (foundation and columns, any added floor) and safe distances for trees must be worked out and confirmed by your engineer.

Chapters:
0:00 Opening
0:23 Plot and setbacks
0:59 Option A: one floor
1:53 Option B: duplex
2:51 Using the open space
3:55 Five mistakes
4:28 Summary

#40x60HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:23 |
| 2 | Option A: one floor | 0:59 |
| 3 | Option B: duplex | 1:53 |
| 4 | Using the open space | 2:51 |
| 5 | Five mistakes | 3:55 |
| 6 | Summary + end card | 4:28 (end card 4:50) |

## [VERIFY] list
1. [VERIFY: setbacks, ground coverage and total built area allowed on a 40x60 plot in North Karnataka towns — local authority / engineer]
2. [VERIFY: that a spread single-floor house usually needs more foundation and roof area than a compact two-floor one — engineer]
3. [VERIFY: foundation and column design for an added floor / splitting the house later — engineer]
4. [VERIFY: number of floors allowed on the plot — local authority]
5. [VERIFY: safe distance of trees from the foundation for the species chosen — engineer] (shown only as a dashed "kept clear" ring, no distance)
6. [VERIFY: whether two cars and two bikes fit in the 40 ft front setback, and whether covered parking counts toward built-up area — engineer / local authority]
7. [VERIFY: rainwater harvesting requirements and options (soak pit / storage) for a plot this size — local authority / engineer]
8. [VERIFY: structural wording in mistake five ("design the foundation first") — engineer]
No setbacks, room sizes, coverage, floor limits, costs, tree distances or numbers appear on screen (only "40 ft / 60 ft", "40×60" and the script's "40 ft front" for the plot itself). The plans' margins are illustrative and never labelled.

## Shorts (2 cut points, 9:16 reframe)
- **Y38-A "40x60: don't waste the space"** (built on R60): 2:52–3:10 (bigger rooms aren't always better → the red block shrinks, the freed space turns into a teal skylight, storage wall and sit-out; "spend it on light, air, storage, and open areas") + 0:34–0:47 (setback strips + "rules may also limit: cover · total built · [set by your local authority]") ≈ 35–40 s (hook "Got a 40x60? Don't waste the extra space.").
- **Y38-B "40x60 planning mistake"**: 4:02–4:10 (mistake two: garden, car and extension ghost fighting for one corner → they spread into their own zones) + 3:30–3:42 (parking on the 40 ft front, doors open, gate swinging clear of the lawn) + 4:34–4:44 ("plan parking, garden and future extension together") ≈ 30–35 s (hook "Garden, parking, extension — plan all three on one drawing.").

## Render (PC, RTX) — 4 equal chunks of ~73.3 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y38/full.html --from 0 --to 73.3 --frames y38f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y38/full.html --from 73.3 --to 146.6 --frames y38f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y38/full.html --from 146.6 --to 219.9 --frames y38f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y38/full.html --from 219.9 --to 293.17 --frames y38f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y38/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y38_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
