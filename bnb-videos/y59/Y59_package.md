# Y59 · 30x60 house plan — best layout ideas · package

Build: `kit3d/y59/full.html` (BNB tile style, Y51/Y45 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plan59.js` = `house.js` + a generic 30×60 long-plot home zoned front to back + every prop as a 3D object: setback strips, the long buildable strip, three translucent band slabs (front · middle · back) with dashed outlines, a long side corridor (red floor + long wall + dashed route) and the dark "tunnel", a teal route through the dining area and the courtyard side to a short lobby, wet-cluster glows with short pipe runs to drain chambers, a stair block that slides into the middle band, a courtyard open to the sky with a sun shaft and warm patches, a roof slab with three openings, a light well with a grille and a drain outlet, a stair skylight with a light fall, a sweeping sun, breeze arrows front → courtyard → rear garden, a rear lawn with a low tree (or a cluttered dumping yard), rear bedroom doors, a red side driveway + garage + lost-width slab that folds away, a car with opening doors and clearance strips, a covered bay, a walking path, a sit-out, 3D boards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 273.94 s (4:34)**, end card from 271.14 s (4:31). Audio: `kit3d/y59/audio_full.m4a` (−14 LUFS). Review stills: `y59/review/`.
Review needed: **engineer** (buildable strip, rooms fitting each band after setbacks, layout wording, courtyard / light-well / skylight sizing, covers, waterproofing and drainage, cross-ventilation wording, car in the front setback) and **local authority** points (setbacks, ground coverage, floors allowed, covered bay vs built-up area, what is allowed in the front setback).

## Title options
1. 30x60 House Plan: Best Layout Ideas (Zone a Long Plot Front to Back)
2. 30x60 Plot: No Dark Corridor — Three Bands, a Courtyard and a Rear Garden
3. Building on a 30x60 Plot? Plan It as a Street with Three Stops

## Description
A 30x60 plot is long: narrow at the road and deep behind it. Planned like a short plot, it turns into a dark tunnel with a corridor down one side. The fix is zoning. This video shows how to take away the setbacks and split the long strip into three bands (the outside world at the front, the family in the middle, quiet at the back), move between the bands through the dining area or a courtyard instead of a side passage, keep the wet areas in clusters, put the stair in the middle, bring light in from above with a courtyard, a light well and a skylight, line up openings for a breeze, keep the cars at the front, treat the rear garden as a second front, and avoid five common mistakes.

The layouts shown are generic examples. Setbacks, ground coverage, the number of floors allowed, whether a covered parking bay counts toward built-up area and what is allowed in the front setback depend on your local rules: check them with your local authority. The structure, whether the rooms fit each band, the courtyard, light well and skylight (their size, covers, waterproofing and drainage) and whether your car fits the front setback must be confirmed by your engineer.

Chapters:
0:00 Opening
0:23 Plot and setbacks
1:05 Layout
2:09 Light
3:01 Parking
3:37 Five mistakes
4:09 Summary

#30x60HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:23 |
| 2 | Layout | 1:05 |
| 3 | Light | 2:09 |
| 4 | Parking | 3:01 |
| 5 | Five mistakes | 3:37 |
| 6 | Summary + end card | 4:09 (end card 4:31) |

## [VERIFY] list
1. [VERIFY: setbacks, ground coverage and floors allowed for a 30x60 plot in North Karnataka towns — local authority / engineer]
2. [VERIFY: layout wording, and whether the rooms fit each band after setbacks — engineer]
3. [VERIFY: courtyard and light-well sizing, covers / grilles, waterproofing and drainage; the stair skylight — engineer]
4. [VERIFY: cross-ventilation wording (lining up openings front → courtyard → rear garden) — engineer / architect]
5. [VERIFY: whether a car fits the front setback of a 30x60 plot — engineer] (the car model is scaled to fit the illustrative front court; it is not a size statement)
6. [VERIFY: whether a covered bay counts toward built-up area, and what is allowed in the front setback — local authority]
No setbacks, room sizes, coverage, courtyard or light-well sizes, floor limits, costs or numbers appear on screen (only "30 ft / 60 ft", "30×60" and "30-foot front" for the plot itself). The plan's margins and band lines are illustrative and never labelled with sizes.

## Shorts (2 cut points, 9:16 reframe)
- **Y59-A "30x60 plot layout idea"**: 1:05–1:27 (a street with three stops: front band for the outside world, middle for the family, back for the bedrooms and the rear garden, rooms rising band by band) + 2:15–2:25 (the courtyard opens with a sun shaft and lights the kitchen and dining) + 2:43–2:51 (the rear garden as a second front, bedroom doors open onto the lawn) ≈ 40 s (hook "A long plot is a street with three stops.").
- **Y59-B "Long plot mistake"**: 1:27–1:52 (the red side passage runs the whole length, "floor area lost" board, then it dissolves into a teal route through the dining area and courtyard to a short lobby) + 3:40–3:43 (mistake one ✕ → through the middle) + 4:03–4:08 ("a line today, a wall tomorrow" board) ≈ 33 s (hook "This corridor is eating your house.").

## Render (PC, RTX) — 4 equal chunks of ~68.5 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y59/full.html --from 0 --to 68.49 --frames y59f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y59/full.html --from 68.49 --to 136.97 --frames y59f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y59/full.html --from 136.97 --to 205.46 --frames y59f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y59/full.html --from 205.46 --to 273.94 --frames y59f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y59/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y59_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
