# Y60 · 24x40 house plan — best layout ideas · package

Build: `kit3d/y60/full.html` (BNB tile style, Y51/Y45 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plan60.js` = `house.js` + a generic 24×40 practical 2BHK + every prop as a 3D object: setback strips + buildable glow, services (sump lid that slides aside, overhead tank on a stand, meter box, drain chamber), a front wall with a big car gate and a small pedestrian gate, one pose-driven stair block (inside near the entrance with its floor area shaded · outside along a side with a rain cover · middle as a divider · wrong poses for the mistakes) + an under-stair store, a utility yard with a wash area and drying line behind the kitchen, a common bath + a guest path, wardrobe / loft glows, room and window glows, chajjas with rain, bath ventilator fans, smoke and breeze arrows, a light shaft, car (doors + clearance strips) and two scooters (exit path, trapped pose), a walking path, plinth lift + ramp, a power point, 3D boards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 281.30 s (4:41)**, end card from 278.50 s (4:38). Audio: `kit3d/y60/audio_full.m4a` (−14 LUFS). Review stills: `y60/review/`.
Review needed: **engineer** (buildable area, service locations, stair options and floor area, sunshade depth, open shaft / skylight, car + bikes in the front setback, ramp) and **local authority** (setbacks, location rules for sump / septic / drain / meter box, outside stairs), **electrician** (power point for an electric scooter).

## Title options
1. 24x40 House Plan: Best Layout Ideas for a Practical 2BHK
2. 24x40 Plot: A Home That Works on a Busy Weekday — Stair, Utility Yard, Parking + 5 Mistakes
3. Building on a 24x40 Plot? Decide These Before the Rooms

## Description
Twenty-four by forty is a size many families buy. This video is about a practical two-bedroom home that works on a busy weekday morning: plan the services (sump, overhead tank, meter box, drain or septic connection, gate) before the rooms, decide the staircase first (inside near the entrance, outside along a side, or in the middle as a divider), give the kitchen a utility yard behind it, give guests a common bathroom they can reach without crossing a bedroom, give every room a window (with a sunshade), park the car on one side and the bikes on the other, and avoid five common mistakes.

The layouts shown are generic examples. Setbacks, location rules for the sump, septic tank, drain connection and meter box, and rules on outside stairs depend on your local authority. Stair options, sunshade depth, an open shaft or skylight, whether a car and bikes fit your front setback, and a ramp from road to plinth must be confirmed by your engineer. Ask an electrician about a power point for an electric scooter.

Chapters:
0:00 Opening
0:28 Plot and setbacks
1:08 Layout
2:11 Light
3:06 Parking
3:48 Five mistakes
4:16 Summary

#24x40HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:28 |
| 2 | Layout | 1:08 |
| 3 | Light | 2:11 |
| 4 | Parking | 3:06 |
| 5 | Five mistakes | 3:48 |
| 6 | Summary + end card | 4:16 (end card 4:38) |

## [VERIFY] list
1. [VERIFY: setbacks for a 24x40 plot — local authority / engineer]
2. [VERIFY: location rules for the sump, septic tank or drain connection and meter box — local authority / engineer]
3. [VERIFY: stair options for this plot, floor area used, and rules on outside stairs — engineer / local authority]
4. [VERIFY: sunshade (chajja) depth and detailing — engineer]
5. [VERIFY: open shaft or skylight for a dark middle — engineer]
6. [VERIFY: car plus bikes in the front setback of a 24x40 plot — engineer] (the car model is scaled to fit the illustrative front strip; it is not a size statement)
7. [VERIFY: ramp from road level to plinth — engineer]
8. [VERIFY: power point for an electric scooter near the parking — electrician]
No setbacks, room sizes, coverage, stair / ramp / tank / sump sizes, floor limits, costs or other numbers appear on screen (only "24 ft / 40 ft" and "24×40" for the plot itself). The plan's margins are illustrative and never labelled.

## Shorts (2 cut points, 9:16 reframe)
- **Y60-A "24x40 plot layout idea"**: 1:08–1:42 (decide the staircase first: inside near the entrance, outside along a side, middle as a divider — red over the kitchen–dining path, then teal) + 1:49–2:05 (living in front, kitchen with a utility yard behind it, common bath + guest path) ≈ 40 s (hook "On this plot, decide the staircase first.").
- **Y60-B "24x40 mistake"**: 0:41–1:07 (the services drop in one by one; the car stops on the sump lid ✕ → the sump slides aside, "services first" board) + 4:02–4:07 (mistake four) ≈ 30–35 s (hook "Where will the sump go? Not under your car.").

## Render (PC, RTX) — 4 equal chunks of ~70 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y60/full.html --from 0 --to 70.33 --frames y60f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y60/full.html --from 70.33 --to 140.65 --frames y60f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y60/full.html --from 140.65 --to 210.98 --frames y60f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y60/full.html --from 210.98 --to 281.3 --frames y60f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y60/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y60_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
