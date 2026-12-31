# Y22 · Brick calculator — how it works · package

Build: `kit3d/y22/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/brick22.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 193.16 s (3:13)**, end card from 190.36 s (3:10). Audio: `kit3d/y22/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y22/review/`.
Review needed: none required (no numbers beyond what the user enters). Optional: a light check of the method wording by an engineer, and the BNB tool owner confirming the calculator's input fields/logic.

## Title options
1. Brick Calculator: How It Works (and How to Order Bricks Right)
2. How Many Bricks Does Your Wall Need? The Calculator Method Explained
3. Brick Calculator Explained: Openings, Brick Size, Wastage, Ordering

## Description
How many bricks does your wall need? Order too few and work stops halfway; order too many and your money sits in a pile on site. This video shows what a brick calculator actually does: the wall inputs (length, height, thickness, one unit throughout), taking away the openings and concrete parts, the brick you're buying plus its mortar joint, adding wastage once, and ordering in batches.

General information only. All values are the ones you enter; ask your engineer or mason for the joint thickness and your engineer or supplier for the wastage allowance, and check the final number with them. Try the BNB brick calculator: buynbuild.blog/brick-calculator

Chapters:
0:00 Opening
0:20 The inputs
0:49 The openings
1:21 The brick size
1:54 Wastage
2:24 Ordering
2:54 Summary

#BrickCalculator #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | The inputs | 0:20 |
| 2 | The openings | 0:49 |
| 3 | The brick size | 1:21 |
| 4 | Wastage | 1:54 |
| 5 | Ordering | 2:24 |
| 6 | Summary + end card | 2:54 (end card 3:10) |

## [VERIFY] list
1. [VERIFY: the method shown (wall area − openings and concrete parts, wall volume ÷ brick-plus-joint, + wastage) and the input fields on the calculator board (length, height, thickness, openings, brick size, joint, wastage) match the BNB brick calculator's actual logic and fields — BNB tool owner]
2. [VERIFY: joint thickness guidance ("ask your engineer or mason") — engineer]
3. [VERIFY: wastage depends on brick quality, handling and cutting, and should be counted once — engineer]
4. [VERIFY: bricks are commonly delivered in loads or fixed lots; the delivery checks (whole, clean edges, the size you entered) — supplier / engineer]
No brick sizes, joint thicknesses, wastage percentages, bricks-per-area figures, prices, truck sizes or worked examples appear anywhere. Every calculator field reads "you enter"; the total row shows "—" and then "calculated" (no number). The truck has no logo.

## Shorts (2 cut points, 9:16 reframe)
- **Y22-A "How many bricks? 30-second method"**: 2:54–3:10 (the four-step summary card) preceded by 1:02–1:09 ("wall area minus openings") ≈ 25–30 s; hook card "You can estimate your bricks in four steps."
- **Y22-B "Brick order mistake to avoid"**: 1:06–1:09 (openings bricked up in red) + 2:16–2:23 (wastage counted twice) + 2:24–2:36 (one huge pile spreads → batches) ≈ 30 s; hook "Ordering bricks for the whole house at once?"; end on 2:47–2:52 (check the first load).

## Render (PC, RTX) — 4 chunks of ~48.3 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y22/full.html --from 0 --to 48.29 --frames y22f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y22/full.html --from 48.29 --to 96.58 --frames y22f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y22/full.html --from 96.58 --to 144.87 --frames y22f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y22/full.html --from 144.87 --to 193.16 --frames y22f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y22/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y22_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
