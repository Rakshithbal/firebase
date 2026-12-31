# Y45 · 20x40 house plan — best layout ideas · package

Build: `kit3d/y45/full.html` (BNB tile style, Y09–Y15/Y28 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plan45.js` = `house.js` + a generic 20×40 2BHK in a line + every prop as a 3D object: light well with sun shaft, cover and rain, service duct + stacked baths, side passage and walking paths, stair + skylight, cross-breeze and vent arrows, car/scooters/gate, stilt columns, 3D boards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 284.34 s (4:44)**, end card from 281.54 s (4:41). Audio: `kit3d/y45/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y45/review/`.
Review needed: **engineer** (buildable strip, 2BHK on one floor vs G+1, duct, light well, stack ventilation, car in the front setback, stilt structure) and **local authority** points (setbacks incl. side setbacks, openings near the side boundary, floors allowed, light-well rules, stilts).

## Title options
1. 20x40 House Plan: Best Layout Ideas (Light, Air and Parking)
2. 20x40 Plot: A 2BHK That Breathes — Layout, Light Well and 5 Mistakes
3. Building on a 20x40 Plot? Don't Make It a Dark Tunnel

## Description
A 20x40 plot is narrow, and with neighbours on both sides a house here can easily turn into a dark tunnel. Planned well, it can be a two-bedroom home that breathes. This video walks through what's left after the setbacks (and which walls can have windows), a layout in a line with one short side passage, bathrooms in one stack beside a service duct, light from the front, the back and the top (a light well and a skylight over the stair), air that crosses from front to back, the parking squeeze on a narrow front (including stilt parking), and five common mistakes.

The layouts shown are generic examples. Setbacks (including side setbacks), openings in walls near the side boundary, the number of floors allowed, light-well rules and stilt parking rules depend on your local rules: check them with your local authority. The structure, the light well, the service duct and any stilt floor must be designed and confirmed by your engineer.

For the front of a narrow house, watch our small house elevation video.

Chapters:
0:00 Opening
0:24 Plot and setbacks
1:05 Layout
2:03 Light and air
3:01 Parking
3:48 Five mistakes
4:19 Summary

#20x40HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:24 |
| 2 | Layout | 1:05 |
| 3 | Light and air | 2:03 |
| 4 | Parking | 3:01 |
| 5 | Five mistakes | 3:48 |
| 6 | Summary + end card | 4:19 (end card 4:41) |

## [VERIFY] list
1. [VERIFY: setbacks for a 20x40 plot, including whether side setbacks apply, and rules on windows/openings in walls near the side boundary — local authority / engineer]
2. [VERIFY: whether a 2BHK fits on one floor after setbacks, or needs G+1 — engineer]
3. [VERIFY: floors allowed — local authority]
4. [VERIFY: service duct design and access — engineer]
5. [VERIFY: light-well size, covering and any rules for it — engineer / local authority]
6. [VERIFY: stack ventilation through a high vent in the light well / stair — engineer / architect]
7. [VERIFY: whether a car fits the front setback of a 20x40 plot — engineer] (the car model is scaled down slightly so it fits the illustrative front strip; it is not a size statement)
8. [VERIFY: stilt parking — structural design, and how stilts count toward height and built-up area — engineer / local authority]
No setbacks, room sizes, coverage, light-well or duct sizes, floor limits, costs or numbers appear on screen (only "20 ft / 40 ft" and "20×40" for the plot itself). The plan's margins are illustrative and never labelled.

## Shorts (2 cut points, 9:16 reframe)
- **Y45-A "20x40: a 2BHK that breathes"**: 2:04–2:58 trimmed to ≈ 40 s (hook "Neighbours on both sides? Light comes from three places." → front, back and top arrows → light well opens with the sun shaft → skylight over the stair, light through both floors → doors line up, breeze crosses; keep the "ask your engineer" board).
- **Y45-B "20x40 mistake"**: 3:51–3:58 (mistake one: side windows, then the wall next door ✕ → light from the well) + 0:51–0:57 (built close to the side: "blind walls?") + 2:19–2:30 (light well opens, cover with open sides) ≈ 30–35 s (hook "Your side windows may not last.").

## Render (PC, RTX) — 4 equal chunks of ~71 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y45/full.html --from 0 --to 71.09 --frames y45f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y45/full.html --from 71.09 --to 142.17 --frames y45f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y45/full.html --from 142.17 --to 213.26 --frames y45f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y45/full.html --from 213.26 --to 284.34 --frames y45f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y45/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y45_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
