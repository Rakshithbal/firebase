# Y28 · 30x50 house plan — best layout ideas · package

Build: `kit3d/y28/full.html` (BNB tile style, Y09–Y15 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plan28.js` = `house.js` + a generic 30×50 courtyard plan + every prop as a 3D object; the tile is adapted to the deeper plot and a second tile slides in for the family-vs-rental split view). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 267.91 s (4:28)**, end card from 265.11 s (4:25). Audio: `kit3d/y28/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y28/review/`.
Review needed: **engineer** (layout, bedrooms that fit, structure for a rental floor, parking) and **local authority** points (setbacks, coverage, floors allowed, rental unit / stair on the plot, separate connections).

## Title options
1. 30x50 House Plan: Best Layout Ideas (Family Home or Home + Rental)
2. 30x50 Plot: Family Layout vs Rental Option, Parking and 5 Mistakes
3. Building on a 30x50 Plot? Decide This First

## Description
A 30x50 plot is long, with more depth than a 30x40, and that opens a real choice: a roomier family home, or a home with a rental portion. This video walks through how setbacks shape a long plot into a narrow buildable strip, a family layout in a line from the gate with a courtyard or light shaft for the long middle, the rental option (separate entry, separate services, a structure designed for it from day one, privacy), parking for one or two households, and five common mistakes.

The layouts shown are generic examples. Setbacks, ground coverage, the number of floors allowed, separate connections and what is allowed in the front setback depend on your local rules: check them with your local authority. Structural design (foundation and columns for an extra floor) must be done and confirmed by your engineer.

For more detail on renting out a floor, watch our rental floor videos.

Chapters:
0:00 Opening
0:24 Plot and setbacks
1:03 Family layout
2:03 The rental option
3:05 Parking for everyone
3:33 Five mistakes
4:05 Summary

#30x50HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:24 |
| 2 | Family layout | 1:03 |
| 3 | The rental option | 2:03 |
| 4 | Parking for everyone | 3:05 |
| 5 | Five mistakes | 3:33 |
| 6 | Summary + end card | 4:05 (end card 4:25) |

## [VERIFY] list
1. [VERIFY: setbacks, ground coverage and floors allowed for a 30x50 plot in North Karnataka towns — local authority / engineer]
2. [VERIFY: how many bedrooms fit on one or two floors after setbacks — engineer]; [VERIFY: rules on windows / openings in walls facing a side boundary — local authority]
3. [VERIFY: separate water and electricity connections for a rental portion — local authority / utilities]
4. [VERIFY: foundation and column design for an extra (rental) floor — engineer]
5. [VERIFY: whether a rental unit and its stair are allowed on the plot / in the setback (the stair is shown inside the buildable strip, near the gate) — local authority]
6. [VERIFY: whether a car fits in the front setback on 30x50, and whether covered parking counts toward built-up area — local authority / engineer]
7. [VERIFY: structural wording in mistake four and services wording in mistake five — engineer / local authority]
No setbacks, room sizes, coverage, floor limits, costs, rents or numbers appear on screen (only "30 ft / 50 ft" and "30×50" for the plot itself). The plan's margins are illustrative and never labelled.

## Shorts (2 cut points, 9:16 reframe)
- **Y28-A "30x50: room for a rental floor?"**: 2:03–2:49 trimmed to ≈ 40 s (hook "Want your 30x50 to pay something back?" → two common ways → own entry (side passage / stair near the gate) → separate services where allowed → structure designed from day one; keep the "[confirm with your engineer]" and "[if separate connections are allowed]" cards).
- **Y28-B "30x50 layout mistake"**: 3:40–3:44 (mistake two: the dark middle, red → courtyard) + 1:13–1:23 (kitchen and dining around a courtyard, sun shaft) + 1:23–1:37 (side windows vs neighbour, "lean on the courtyard") ≈ 30–35 s (hook "The long, dark middle — fix it like this.").

## Render (PC, RTX) — 4 equal chunks of ~67 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y28/full.html --from 0 --to 67 --frames y28f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y28/full.html --from 67 --to 134 --frames y28f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y28/full.html --from 134 --to 201 --frames y28f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y28/full.html --from 201 --to 267.91 --frames y28f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y28/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y28_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
