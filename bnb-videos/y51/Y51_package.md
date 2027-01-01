# Y51 · 25x40 house plan — best layout ideas · package

Build: `kit3d/y51/full.html` (BNB tile style, Y45 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plan51.js` = `house.js` + a generic 25×40 open 2BHK with a side courtyard + every prop as a 3D object: setback strips that turn into a paved front court, a side passage with planters and a back yard with a drying line, removable inside walls + a kitchen counter, a sightline from the front door to a back window, bedroom/bath blocks + a glowing wet wall, a dashed G+1 ghost, the side courtyard notch with sun shaft, slatted cover, rain and air arrows, high ventilator strips with borrowed light, a stair with a solid wall or an open rail, a tall solid front vs a low wall with a grille, car/scooters/walking path/sit-out, 3D boards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 275.57 s (4:36)**, end card from 272.77 s (4:33). Audio: `kit3d/y51/audio_full.m4a` (−14 LUFS). Review stills: `y51/review/`.
Review needed: **engineer** (buildable area, two bedrooms side by side, 2BHK/3BHK on one floor vs G+1, side courtyard, ventilators, stair rail, car + walking path in the front court) and **local authority** points (setbacks incl. side setbacks, windows near the side boundary, floors allowed, courtyard rules, compound wall and gate rules).

## Title options
1. 25x40 House Plan: Best Layout Ideas (Make a Narrow Plot Feel Open)
2. 25x40 Plot: A Home You Can See Through — Layout, Light and 5 Mistakes
3. Building on a 25x40 Plot? Use the Extra Feet to Open It Up

## Description
A 25x40 plot is narrow, but a little wider than the narrowest ones. Those few extra feet can go into one more room, or they can make the whole house feel open. This video is about the second: how to give every setback strip a job (a paved front court, a side passage, a small back yard), use fewer walls so living, dining and kitchen become one space with a long view from the front door, group the bedrooms and bathrooms at the back, bring light into the middle with a side courtyard and borrowed light through high ventilators and an open stair rail, plan the front court for the car, bikes and a sitting space behind a partly open front, and avoid five common mistakes.

The layouts shown are generic examples. Setbacks (including side setbacks), windows in walls near the side boundary, the number of floors allowed, courtyard rules and compound wall and gate rules depend on your local rules: check them with your local authority. The structure, the courtyard and its cover, ventilators, the stair rail and whether your car fits the front court with a walking path must be confirmed by your engineer.

For very narrow plots, watch our 20x40 house plan video.

Chapters:
0:00 Opening
0:25 Plot and setbacks
1:08 Layout
2:04 Light
2:59 Parking and the front
3:40 Five mistakes
4:11 Summary

#25x40HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:25 |
| 2 | Layout | 1:08 |
| 3 | Light | 2:04 |
| 4 | Parking and the front | 2:59 |
| 5 | Five mistakes | 3:40 |
| 6 | Summary + end card | 4:11 (end card 4:33) |

## [VERIFY] list
1. [VERIFY: setbacks for a 25x40 plot, including whether side setbacks apply, and rules on windows in walls near the side boundary — local authority / engineer]
2. [VERIFY: whether two bedrooms fit side by side at the back, and whether a 2BHK or 3BHK fits on one floor or needs G+1 — engineer]
3. [VERIFY: floors allowed — local authority]
4. [VERIFY: side-courtyard size, its covering and any rules for it — engineer / local authority]
5. [VERIFY: high windows / ventilator strips over inside walls — engineer]
6. [VERIFY: stair rail height and gaps, safe for children — engineer]
7. [VERIFY: whether a car fits the front setback of a 25x40 plot with a walking path beside it — engineer] (the car model is scaled to fit the illustrative front court; it is not a size statement)
8. [VERIFY: compound wall height and gate rules — local authority]
No setbacks, room sizes, coverage, courtyard sizes, wall or gate heights, floor limits, costs or numbers appear on screen (only "25 ft / 40 ft" and "25×40" for the plot itself, and "20×40" on the watch-next board). The plan's margins are illustrative and never labelled.

## Shorts (2 cut points, 9:16 reframe)
- **Y51-A "25x40 plot layout idea"**: 1:09–1:27 (fewer walls, the sightline from the front door through living–dining–kitchen to a window and green) + 2:13–2:26 (the side courtyard is cut where living meets dining, sun shaft) ≈ 35–40 s (hook "Stand at the front door. What do you see?").
- **Y51-B "Narrow plot mistake"**: 3:43–3:52 (mistakes one and two: dead strips ✕ → court, yard, passage; walls everywhere ✕ → one space) + 0:46–0:54 ("your only outdoor space · not leftovers · give each one a job") + 0:55–1:07 (the strips turn into a court, a yard and a passage) ≈ 30–35 s (hook "Every foot used for rooms — and the house feels smaller.").

## Render (PC, RTX) — 4 equal chunks of ~69 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y51/full.html --from 0 --to 68.89 --frames y51f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y51/full.html --from 68.89 --to 137.79 --frames y51f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y51/full.html --from 137.79 --to 206.68 --frames y51f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y51/full.html --from 206.68 --to 275.57 --frames y51f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y51/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y51_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
