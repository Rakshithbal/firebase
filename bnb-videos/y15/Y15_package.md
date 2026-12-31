# Y15 · 30x40 house plan — best layout ideas · package

Build: `kit3d/y15/full.html` (BNB tile style, Y09–Y13 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plan15.js` = `house.js` + a generic single-floor 30×40 plan + every prop as a 3D object). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 282.21 s (4:42)**, end card from 279.41 s (4:39). Audio: `kit3d/y15/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y15/review/`.
Review needed: **engineer** (layout, structure for a future floor, parking) and **local authority** points (setbacks, coverage, allowed floors).

## Title options
1. 30x40 House Plan: Best Layout Ideas (Single Floor, Ready for G+1)
2. 30x40 Single-Floor House Plan: Setbacks, Zones, Parking and 5 Mistakes
3. Building on a 30x40 Plot? Plan It Like This

## Description
Building on a 30x40 plot? This video walks through a simple way to plan it: start with the buildable area left after setbacks, split a single floor into three zones (living in front, kitchen and dining in the middle, bedrooms at the back), cluster the bathrooms, bring light into the middle, and keep a future floor possible with the right structure, a reserved staircase and planned services. We also cover parking and gates on a 30-foot front, and five common mistakes.

The layout shown is a generic example. Setbacks, ground coverage, built-up area and the number of floors allowed depend on your local rules: check them with your local authority. Structural design (foundation and columns for a future floor) must be done and confirmed by your engineer.

Want the full two-floor layout? Watch our 30x40 G+1 house plan video (Y02).

Chapters:
0:00 Opening
0:27 Plot and setbacks
1:12 Single-floor layout
2:10 Planning for G+1
3:09 Parking
3:51 Five mistakes
4:22 Summary

#30x40HousePlan #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Plot and setbacks | 0:27 |
| 2 | Single-floor layout | 1:12 |
| 3 | Planning for G+1 | 2:10 |
| 4 | Parking | 3:09 |
| 5 | Five mistakes | 3:51 |
| 6 | Summary + end card | 4:22 (end card 4:39) |

## [VERIFY] list
1. [VERIFY: setback sizes, ground coverage and total buildable / built-up area for a 30x40 plot in North Karnataka towns — local authority / engineer]
2. [VERIFY: whether a 2BHK or 3BHK single-floor layout fits the buildable area after setbacks — engineer]
3. [VERIFY: foundation and column design for a future floor — engineer]
4. [VERIFY: allowed number of floors on this plot — local authority]
5. [VERIFY: whether a car fits in the front setback on a 30x40 plot — engineer]
6. [VERIFY: whether covered parking inside the house is allowed and how it counts towards built-up area; what is allowed in the setback (gates) — local authority]
7. [VERIFY: structural wording in mistake four ("a foundation and columns designed for one floor") — engineer]
No setbacks, room sizes, coverage, floor limits, costs or numbers appear on screen (only "30 ft / 40 ft" for the plot itself). The plan's margins are illustrative and never labelled.

## Shorts (2 cut points, 9:16 reframe)
- **Y15-A "30x40: the layout most families pick"**: 1:12–2:10 trimmed to ≈ 40 s (hook "One floor, three zones, zero wasted space." → public in front, working in the middle, quiet at the back; keep the "test it on paper with your engineer" card).
- **Y15-B "30x40 mistake that blocks a future floor"**: 2:21–2:43 (foundation + columns, "confirm with your engineer", stair slot) + 4:08–4:17 (mistakes 4–5) ≈ 35 s (hook "Adding a floor later? This stops you.").

## Render (PC, RTX) — 4 chunks of ~71 s (the video is 4:42, so chunks are longer than Y13's 47 s), can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y15/full.html --from 0 --to 71 --frames y15f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y15/full.html --from 71 --to 142 --frames y15f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y15/full.html --from 142 --to 213 --frames y15f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y15/full.html --from 213 --to 282.21 --frames y15f_d
```
(Prefer 6 chunks of ~47 s? Use 0–47, 47–94, 94–141, 141–188, 188–235, 235–282.21.)
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y15/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y15_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
