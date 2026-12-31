# Y21 · Foundation mistakes that weaken a house · package

Build: `kit3d/y21/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/foundation21.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 282.93 s (4:43)**, end card from 280.13 s (4:40). Audio: `kit3d/y21/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y21/review/`.
Review needed: **engineer** (soil test, depth/design, cover, curing, black cotton soil).

## Title options
1. 5 Foundation Mistakes That Weaken a House (Avoid Them Before the Pit Is Dug)
2. Foundation Mistakes: Soil Test, Depth, Steel Cover, Curing and Black Cotton Soil
3. Your Foundation Is Buried Forever: 5 Mistakes to Avoid First

## Description
A foundation is the one part of your house you'll never see again, and its mistakes are buried with it until cracks show up years later. This video walks through five foundation mistakes that are easy to avoid if you know them before the pit is dug: skipping the soil test, copying the depth and design from another house, steel without cover, poor curing, and building on black cotton soil without a plan.

General information only, not engineering advice. The depth, footing size, cover, curing method and duration, and any black-soil solution are your engineer's decisions for your plot.

Chapters:
0:00 Opening
0:29 Skipping the soil test
1:14 Guessing the depth and design
2:03 Steel with no cover
2:54 Poor curing
3:37 Black cotton soil
4:23 Summary

#Foundation #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Skipping the soil test | 0:29 |
| 2 | Guessing the depth and design | 1:14 |
| 3 | Steel with no cover | 2:03 |
| 4 | Poor curing | 2:54 |
| 5 | Black cotton soil | 3:37 |
| 6 | Summary + end card | 4:23 (end card 4:40) |

## [VERIFY] list
1. [VERIFY: when a soil test is needed for a house and what it should cover — engineer]
2. [VERIFY: factors that decide footing depth and size (soil, floors, column load, drawing); designing for a future floor; written approval for changes; pit inspection before the pour — engineer]
3. [VERIFY: how missing cover leads to rust and cracking; the cover required; how column bars anchor into the footing — engineer]
4. [VERIFY: how early drying affects concrete strength and cracking; curing methods and duration for footings and columns; when backfilling and loading can start — engineer]
5. [VERIFY: behaviour of black cotton soil and its link to cracks in North Karnataka; the options shown (deeper footing to firm ground, another foundation type, replacing some soil, care around the plinth/apron + drains); keeping water away from the foundation — engineer]
No depths, footing sizes, steel sizes, concrete grades, cover sizes, curing days, costs or crack statistics appear anywhere. The measuring rod has no numbers (tag "[from your drawing]"), the drawing has blank dimension tags, the calendar has a blank day grid ("[days: ask your engineer]"). Cards carry "[ask your engineer]" / "[how much cover: your engineer's drawing]".

## Shorts (2 cut points, 9:16 reframe)
- **Y21-A "Foundation mistake #1"**: 0:29–1:13 trimmed to ≈ 35 s (hook "Your neighbour skipped the soil test. Should you?" over S1_2; soft band + soil core; "ask before the design starts").
- **Y21-B "Why foundations crack on black soil"**: 3:41–4:22 trimmed to ≈ 40 s (hook "Wet, it swells. Dry, it shrinks." over S5_2; swell/shrink + wall cracks; "tell your engineer early"; drain turned away; "your engineer's decision, after the soil test").

## Render (PC, RTX) — 4 chunks of ~70.7 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y21/full.html --from 0 --to 70.73 --frames y21f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y21/full.html --from 70.73 --to 141.47 --frames y21f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y21/full.html --from 141.47 --to 212.2 --frames y21f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y21/full.html --from 212.2 --to 282.93 --frames y21f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y21/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y21_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
