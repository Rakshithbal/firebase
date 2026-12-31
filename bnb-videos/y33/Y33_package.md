# Y33 · Waterproofing mistakes that cause leaks · package

Build: `kit3d/y33/full.html` (BNB tile style, Y21 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/waterproof33.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 290.81 s (4:51)**, end card from 288.01 s (4:48). Audio: `kit3d/y33/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y33/review/`.
Review needed: **engineer** (surface prep, joints and corners, slope, ponding test, products).

## Title options
1. 5 Waterproofing Mistakes That Cause Leaks (Check Before the Tiles Go Down)
2. Waterproofing Mistakes: Dusty Surface, Corners, Slope, Ponding Test and the Wrong Product
3. Why New Terraces and Bathrooms Leak: 5 Waterproofing Mistakes

## Description
Most leaks aren't caused by a bad product. They're caused by how it was put on. This video walks through five workmanship mistakes on the terrace and in the bathroom of a house being built: coating a surface that isn't ready, forgetting the corners and joints, getting the slope wrong, skipping or rushing the ponding test, and the wrong product or the right product used the wrong way. Check each one before the tiles go down, because after that you can't see it.

General information only, not engineering advice. The surface preparation, the treatment of corners and joints, the slope and drain points, how long the ponding test runs and which product suits each area are decisions for your engineer and applicator.

For which type of waterproofing suits which area, watch our waterproofing solutions video.

Chapters:
0:00 Opening
0:26 A surface that isn't ready
1:15 Forgetting the edges
2:08 Getting the slope wrong
2:52 Skipping the ponding test
3:38 Wrong product, or used wrong
4:29 Summary

#Waterproofing #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | A surface that isn't ready | 0:26 |
| 2 | Forgetting the edges | 1:15 |
| 3 | Getting the slope wrong | 2:08 |
| 4 | Skipping the ponding test | 2:52 |
| 5 | Wrong product, or used wrong | 3:38 |
| 6 | Summary + end card | 4:29 (end card 4:48) |

## [VERIFY] list
1. [VERIFY: surface preparation steps (cleaning, removing loose material, repairing cracks and holes); that some products need a slightly damp surface and others a dry one — engineer]
2. [VERIFY: rounded fillets at floor-wall corners; reinforcing strips or extra layers at joints and corners; how high the waterproofing turns up bathroom walls and in the shower area; sealing pipe collars and floor traps into the waterproofing — engineer]
3. [VERIFY: slope direction and drain points (no figures); checking the fall with a little water before tiling — engineer]
4. [VERIFY: how a ponding test is done (drains blocked, water kept standing, checking below); how long the water should stand (kept off screen); checking the ceiling and walls below; re-testing after a repair; keeping a dated photo — engineer]
5. [VERIFY: that products differ by area and some may not suit an open terrace in full sun; compatibility between products; effects of extra water, one thick coat instead of the coats asked for, and early foot traffic; what a written warranty usually covers — engineer]
No product brands, coverage rates, coat thicknesses, cure or waiting times, slope figures, upturn heights or ponding-test durations appear anywhere. The upturn band carries a blank tag "[height: ask your engineer]", the level post has no scale, the photo card has a blank date, the bill and WARRANTY · SAMPLE boards have blank fields, the tins are blank.

## Shorts (2 cut points, 9:16 reframe)
- **Y33-A "Waterproofing step most skip"**: 1:19–2:07 trimmed to ≈ 40 s (hook "The flat area isn't where it leaks." over S2_2; corner, parapet joint, pipe and trap glow red → fillet + strip → upturn band "[height: ask your engineer]" → sealed rings).
- **Y33-B "The leak you built in"**: 2:27–2:51 + 3:05–3:12 + 3:27–3:37 trimmed to ≈ 35 s (hook "Tiles on, test skipped." over the bathroom sloping to the door; mark the slope, water test before tiles; tiler waiting; level drops → fix → test again → tiles).

## Render (PC, RTX) — 4 chunks of ~72.7 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y33/full.html --from 0 --to 72.7 --frames y33f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y33/full.html --from 72.7 --to 145.41 --frames y33f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y33/full.html --from 145.41 --to 218.11 --frames y33f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y33/full.html --from 218.11 --to 290.81 --frames y33f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y33/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y33_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
