# Y41 · Vaastu for plot selection · package

Build: `kit3d/y41/full.html` (BNB tile style, Y09–Y13/Y19/Y31 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/plots41.js`, compass rose imported read-only from `kit/vaastu.js`, rain from `kit/elevation.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 284.01 s (4:44)**, end card from 281.21 s (4:41). Audio: `kit3d/y41/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y41/review/` (15 stills + `y41_contact_sheet.jpg`).
Review needed: **Vaastu consultant (optional)** for every shape / slope / road statement; **advocate** for the documents beat and "public road on record"; **engineer** for slope, filling, filled ground and soil; **local authority** for open-space rules, services and power-line distances.
Tone: Vaastu shown as a tradition many families follow, always paired with the practical reason (usable area, drainage, safety, light and air). No promises of luck, health or wealth, no fear, no charts, no deities, no people, no real maps, no brands. Angle: choosing a plot before you buy (not Y05 house planning, not Y19 entrance); the DC conversion detail is left to Y36.

## Title options
1. Vaastu for Plot Selection: Shape, Slope, Road and the Checks That Matter
2. Buying a Plot? Vaastu Tradition and Practical Checks, Side by Side
3. Plot Vaastu, Explained Calmly (Papers and Safety First)

## Description
Before you build a house, you choose the land, and for many families Vaastu is part of that choice. But a plot that looks right in tradition can still have problems on paper, or under the soil. In this video: what tradition usually says about a plot's shape, its slope and its road, the practical checks that matter just as much (documents, services, the ground, the surroundings), and how to balance the two before you pay an advance.

Vaastu is presented here as tradition, not as engineering or a promise of any result. Details differ between traditions and consultants: take your Vaastu consultant to the actual site before you pay an advance, let an advocate check every paper before any money moves, ask your engineer about slope, filling and soil, and confirm open-space rules and services with your local authority. Farmland? Our DC conversion video explains how conversion works.

Chapters:
0:00 Opening
0:27 Shape
1:17 Slope
2:01 Road position
2:58 Practical checks
3:50 Balance
4:30 Summary

#Vaastu #PlotVaastu #BuyingAPlot #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Shape | 0:27 |
| 2 | Slope | 1:17 |
| 3 | Road position | 2:01 |
| 4 | Practical checks | 2:58 |
| 5 | Balance | 3:50 |
| 6 | Summary + end card | 4:30 (end card 4:41) |

## [VERIFY] list
1. [VERIFY: square / rectangular generally preferred; cut corners, corners that stick out, irregular outlines "looked at more carefully"; plots widening vs narrowing towards the back viewed differently — Vaastu consultant] (on screen: five plots, neutral blue tilt for the "closer look", dashed widening outline)
2. [VERIFY: on an irregular plot the usable part is often a neat rectangle and the odd strip can become garden / sit-out / parking — architect / local authority]
3. [VERIFY: slope preference "a little higher towards the south and west, gently lower towards the north and east" — Vaastu consultant] (on screen: back-right = south-west because the road side is north; compass beside the tile)
4. [VERIFY: a plot below road level may need filling; filled ground needs careful foundation design; gentle slopes can often be levelled, low-lying drainage is harder to fix — engineer]
5. [VERIFY: road-position views — road straight at the plot (T-junction) commonly avoided, corner plots depend on which two sides — Vaastu consultant]
6. [VERIFY: open-space rules may apply on both roads of a corner plot — local authority] (on screen only as "maybe on both roads · confirm with your local authority")
7. [VERIFY: whether the road is a public road on record — advocate / local authority] (SAMPLE layout board, no real map)
8. [VERIFY: documents to check before buying — clear title, right land use, approved layout, khata in the seller's name, conversion of farmland — advocate] (SAMPLE cards with no text content)
9. [VERIFY: services — water connection or source, drainage line, electricity nearby — local authority]
10. [VERIFY: old pits, filled land, black cotton soil "common in many parts of North Karnataka" and its effect on foundation design — engineer] (the region claim is only in the voice-over)
11. [VERIFY: high-tension lines, open drains, stream beds near the plot — local authority / electricity supply company]
12. [VERIFY: priorities wording (documents and safety first, then access / drainage / water, then tradition; consultant on site before the advance) — Vaastu consultant / advocate]
13. [VERIFY: the DC conversion video (Y36) exists and its title/link before publishing (description / end screen) — BNB team]
No sizes, levels, distances, setbacks, fees, prices, percentages or legal rules appear anywhere.

## Shorts (2 cut points, 9:16 reframe)
- **Y41-A "Plot Vaastu: 3 checks"**: 0:27–0:32 (square / rectangle preferred) + 0:50–0:54 (a regular plot is easier to build on) + 1:18–1:32 (slope + where the rainwater goes) + 2:19–2:33 (road straight at the plot, consultant on site) ≈ 37 s.
- **Y41-B "Plot Vaastu myth"**: 3:55–4:12 (papers and safety first; a doubtful title or flooding is not worth buying; then access, drainage, water, then tradition) + 4:19–4:29 (planned inside a good plot vs can't be planned away) ≈ 27 s.

## Render (PC, RTX) — 4 chunks of ~71 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y41/full.html --from 0 --to 71 --frames y41f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y41/full.html --from 71 --to 142 --frames y41f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y41/full.html --from 142 --to 213 --frames y41f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y41/full.html --from 213 --to 284.01 --frames y41f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y41/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y41_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
