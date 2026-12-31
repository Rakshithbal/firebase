# Y17 · 3BHK house plan ideas · package

Build: `kit3d/y17/full.html` (BNB tile style, Y09–Y13 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/bhk17.js` using `kit/house.js` read-only; plans `kit3d/y17/plans/y17_A|B|C.json`). Draft voice: Kokoro `am_michael` (real audio; "3BHK" is voiced as "three B H K").
**Total duration: 278.47 s (4:38)**, end card from 275.67 s (4:35). Audio: `kit3d/y17/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y17/review/`.
Review needed: **engineer** (layouts, upper-floor structure, bathroom plumbing / drainage, ventilation).

## Title options
1. 3BHK House Plan Ideas: 3 Layouts for Narrow and Wide Plots
2. 3BHK Home Layout Ideas (Bathrooms, Storage and Mistakes to Avoid)
3. Planning a 3BHK? Watch This Before You Draw

## Description
Planning a 3BHK house? This video starts with what a 3BHK really needs, then walks through three common layout ideas: a long single floor for a narrower plot, a wide single floor for a wider plot, and a two-floor plan. It also covers where to put the bathrooms, smart storage ideas, and three planning mistakes to avoid.

All layouts are generic examples, not to scale. Plot widths, setbacks, the structure for an upper floor, and the plumbing and drainage layout must be checked with your engineer and your local rules.

Chapters:
0:00 Opening
0:33 What a 3BHK needs
1:25 Three layout options
2:36 Bathrooms
3:23 Storage
3:55 Common mistakes
4:22 Summary

#3BHK #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What a 3BHK needs | 0:33 |
| 2 | Three layout options | 1:25 |
| 3 | Bathrooms | 2:36 |
| 4 | Storage | 3:23 |
| 5 | Common mistakes | 3:55 |
| 6 | Summary + end card | 4:22 (end card 4:35) |

## [VERIFY] list
1. [VERIFY: that each example layout (A narrower single floor, B wider single floor, C two floors) fits typical plot widths and setbacks — engineer / local rules]
2. [VERIFY: two-floor structure must be planned for the upper floor from day one — engineer]
3. [VERIFY: bathroom grouping, stacking one above the other, pipe runs and drainage advice — engineer]
4. [VERIFY: bathroom (and kitchen) ventilation requirements: window or exhaust — engineer / bye-laws]
No plot sizes, room sizes, costs, percentages or rules appear on screen. "2 or 3?" bathrooms is shown as a question only. Plan units in the JSON files are internal drawing units, never displayed.

## Shorts (2 cut points, 9:16 reframe)
- **Y17-A "3BHK plan: the room order that works"**: 1:28–1:47 (Option A: living at the front → kitchen/dining → bedrooms, light shaft) + 0:58–1:04 (elder's room on the ground floor near a toilet). ≈ 40 s.
- **Y17-B "3BHK mistake: bathroom placement"**: 2:53–3:22 (bathrooms close together or stacked → short pipe runs; toilet door onto the dining table → small lobby; window or exhaust; keep "confirm with your engineer"). ≈ 30–35 s (add 4:07–4:10 "bathroom door facing the dining" as the hook if needed).

## Render (PC, RTX) — 4 chunks of ~70 s, can run 4 at once
(This video is longer than Y13, so the four chunks are ~70 s instead of ~47 s; split into 6 × ~47 s if preferred.)
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y17/full.html --from 0 --to 70 --frames y17f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y17/full.html --from 70 --to 140 --frames y17f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y17/full.html --from 140 --to 210 --frames y17f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y17/full.html --from 210 --to 278.47 --frames y17f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y17/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y17_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
