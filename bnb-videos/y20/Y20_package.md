# Y20 · How to fix wall cracks — types and causes · package

Build: `kit3d/y20/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/cracks20.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 175.76 s (2:56)**, end card from 172.96 s (2:53). Audio: `kit3d/y20/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y20/review/`.
Review needed: **engineer** (which cracks are serious, causes, repair methods, warning signs).

## Title options
1. How to Fix Wall Cracks: Types and Causes (When to Call an Engineer)
2. Wall Cracks Explained: Hairline, Diagonal or Horizontal?
3. Is That Crack in Your Wall Serious? Read It in 3 Minutes

## Description
Found a thin line on your wall? Most cracks are harmless, some are an early warning. This video covers the three crack types to know (hairline, diagonal and horizontal), what usually causes them, why a crack filled without fixing its cause comes back, and when to stop and call an engineer.

General information only, not engineering advice. Get an engineer to look at diagonal, horizontal or widening cracks, and don't attempt structural repairs yourself.

Chapters:
0:00 Opening
0:17 Hairline cracks
0:56 Diagonal cracks
1:19 Horizontal cracks
1:39 Causes
2:19 When to call an engineer
2:46 Summary

#WallCracks #HomeRepair #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Hairline cracks | 0:17 |
| 2 | Diagonal cracks | 0:56 |
| 3 | Horizontal cracks | 1:19 |
| 4 | Causes | 1:39 |
| 5 | When to call an engineer | 2:19 |
| 6 | Summary + end card | 2:46 (end card 2:53) |

## [VERIFY] list
1. [VERIFY: what counts as a hairline crack, the usual repair (open, fill, repaint), early cracks in new plaster and how long to wait before the final coat of paint — engineer]
2. [VERIFY: diagonal cracks from door/window corners as a sign of settlement or differential movement; sticking doors/windows — engineer]
3. [VERIFY: causes of horizontal cracks (pressure on the wall, slab movement, moisture) — engineer]
4. [VERIFY: list of causes (curing, heat/cold, brick–concrete joint, dampness, soil settlement, extra load, tree roots) and mesh-strip treatment at wall–column joints — engineer]
5. [VERIFY: warning signs for calling an engineer (diagonal, horizontal, widening, through the wall, recurring, doors jamming, floor sinking) and the pencil-mark/date/photo monitoring tip — engineer]
No crack widths, sizes, waiting periods, costs or product names appear anywhere. The calendar board has an unnumbered day grid; the date on the wall is a placeholder "dd / mm"; the phone frame has no logo. Cards carry "[confirm with your engineer]".

## Shorts (2 cut points, 9:16 reframe)
- **Y20-A "Read your wall crack in 30 seconds"**: 0:17–1:39 trimmed to ≈ 45 s (hairline: fill and watch; diagonal and horizontal: engineer first; keep the "engineer first" cards).
- **Y20-B "The crack you shouldn't just paint over"**: 0:56–1:18 (diagonal from the window corner, red ✕ on the roller, helmet "engineer first", sticking door). ≈ 23 s; optionally add 2:19–2:25 ("call an engineer if…").

## Render (PC, RTX) — 4 chunks of ~44 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y20/full.html --from 0 --to 44 --frames y20f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y20/full.html --from 44 --to 88 --frames y20f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y20/full.html --from 88 --to 132 --frames y20f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y20/full.html --from 132 --to 175.76 --frames y20f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y20/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y20_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
