# Y23 · Best TMT steel bars 2026 (compare by type, not brand) · package

Build: `kit3d/y23/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/steel23.js`: generic ribbed bar bundles with blank grade tags, cut-away bar, hero bar with generic markings, SAMPLE drawing / bill / test certificate, truck, tape + scale, blank weight chart, storage on blocks under a tarp, rust close-ups, cold-bend bench, column cage with cover blocks). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 256.59 s (4:17)**, end card from 253.79 s (4:13). Audio: `kit3d/y23/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y23/review/`.
Review: **engineer** (grades, markings, weight check, storage, on-site points).

## Title options
1. Best TMT Steel Bars 2026: Compare by Type, Not Brand
2. How to Choose TMT Steel for Your House (Grades, Markings, Weight Check)
3. TMT Steel Buying Guide: 5 Checks Before You Accept the Delivery

## Description
Searching for the best TMT steel usually gives you lists of brands. This video isn't one of them. The best steel for your house is the grade your structural engineer has written on the drawing, and bars that pass a few simple checks when they reach your site: grades explained in plain words, markings and the test certificate, a weight check against your engineer's chart, dry storage, and what to watch before the concrete is poured.

General information only. No brands are ranked or recommended. Confirm the grade, the weight chart and every check with your structural engineer.

Chapters:
0:00 Opening
0:24 Grades
1:29 Markings
2:18 Weight check
2:56 Storage
3:28 On site
4:00 Summary

#TMTSteel #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Grades | 0:24 |
| 2 | Markings | 1:29 |
| 3 | Weight check | 2:18 |
| 4 | Storage | 2:56 |
| 5 | On site | 3:28 |
| 6 | Summary + end card | 4:00 (end card 4:13) |

## [VERIFY] list (all: structural engineer confirms)
1. Plain-language explanation of TMT (thermo-mechanically treated; hard outer layer, flexible core).
2. What the grade number means (VO names "Fe 500 / Fe 550" as examples only; not shown on screen, tags are blank), what suffix letters usually mean (more flexibility / rust resistance), and "a higher grade isn't automatically better; the design is made for one grade".
3. Markings rolled on bars (grade, often maker and size), their regular spacing, and the certification-mark wording (VO: "standard-certification mark … from the Bureau of Indian Standards"; on screen only a generic symbol, no real logo).
4. Test certificate available per batch from the maker.
5. Steel generally sold by weight; standard weight per metre by size and the allowed variation (kept OFF screen — the chart card is blank, "from your engineer").
6. On-site weighing method (cut/pick a sample, measure, weigh, compare); count bars and match the bill before signing.
7. Storage advice (off the ground on blocks/supports, covered, air underneath, sizes apart with tags); light surface rust vs flaking/thinning rust.
8. Cold bending, no heating; laps and cover blocks as per drawing; pre-pour inspection points (grade, size, number of bars, spacing).
No brand names, logos, prices, weights, tolerances, bar sizes or recommended grades appear anywhere on screen.

## Shorts (2 cut points, 9:16 reframe)
- **Y23-A "TMT check at delivery: 3 steps"**: 1:47–2:10 (pick bars from different bundles, markings, bill, test certificate) + 2:31–2:55 (weight check vs the engineer's chart, count and match the bill before signing), trimmed to ≈ 40 s.
- **Y23-B "TMT myth: higher grade is always better"**: 1:06–1:28 (myth → design is made for one grade → buy what the drawing says → ask your engineer before switching). ≈ 22 s (add the 0:52–1:05 suffix-letter beat for ≈ 35 s).

## Render (PC, RTX) — 4 chunks of ~64 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y23/full.html --from 0 --to 64.15 --frames y23f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y23/full.html --from 64.15 --to 128.3 --frames y23f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y23/full.html --from 128.3 --to 192.44 --frames y23f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y23/full.html --from 192.44 --to 256.59 --frames y23f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y23/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y23_full_v1.mp4`
