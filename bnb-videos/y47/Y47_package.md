# Y47 · Vaastu remedies without demolition · package

Build: `kit3d/y47/full.html` (BNB tile style, Y09–Y13/Y19/Y31 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/remedies47.js`, which imports `kit/kitchen31.js` read-only for the house shell, the kitchen and the compass). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 264.38 s (4:24)**, end card from 261.58 s (4:21). Audio: `kit3d/y47/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y47/review/` (15 stills + `y47_contact_sheet.jpg`).
Review needed: **Vaastu consultant (optional)** for every direction / placement statement; **engineer** for anything structural (walls, beams, columns, openings); **gas fitter / gas supplier** for the gas line; **plumber / engineer** for toilets and drains.
Tone: existing homes only, non-structural changes (move things, not walls). Vaastu is shown as a tradition many families follow, always paired with the practical reason (light, air, dryness, safety). No promises of luck, health or wealth, no fear, no remedy products, no charts (the floor ring around the bed has no labels and is tagged "illustration only"), no colour names, no deities, no people, no brands, no costs.

## Title options
1. Vaastu Remedies Without Demolition: Simple Fixes for the Home You Already Have
2. Already Moved In? Vaastu Adjustments That Don't Need Breaking Walls
3. Move Furniture, Not Walls: Calm, Practical Vaastu Remedies

## Description
Many families start thinking about Vaastu only after they've moved in: a resale house, an inherited home, or one built before Vaastu mattered to them. Then someone says the bedroom or the kitchen is in the "wrong" place. Breaking walls is rarely the answer. This video covers when an adjustment makes sense, simple remedies (clutter, light, leaks, paint), layout tweaks inside the rooms you already have (bed, desk, stove, room roles, heavy storage), what not to do, and how to keep it all in balance.

Vaastu is presented here as a tradition, not as engineering or a promise of any result. Details differ between traditions and consultants: ask a Vaastu consultant to visit your home as it is and ask for suggestions that need no structural work. Never break or cut a wall, beam or column without your engineer; gas line changes only by a trained gas fitter; toilet and drain changes only after planning with your plumber / engineer. Be careful with anyone who uses fear to sell an expensive fix.

Chapters:
0:00 Opening
0:31 When to adjust
1:15 Simple remedies
2:00 Layout tweaks
2:57 What not to do
3:43 Balance
4:11 Summary

#Vaastu #VaastuRemedies #HomeTips #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | When to adjust | 0:31 |
| 2 | Simple remedies | 1:15 |
| 3 | Layout tweaks | 2:00 |
| 4 | What not to do | 2:57 |
| 5 | Balance | 3:43 |
| 6 | Summary + end card | 4:11 (end card 4:21) |

## [VERIFY] list
1. [VERIFY: how consultants usually assess an existing home (on-site visit, directions measured on site, non-structural suggestions) — Vaastu consultant]
2. [VERIFY: keeping the north-east part clean and open; wall colours by direction (no colours named or shown as a chart) — Vaastu consultant]
3. [VERIFY: sleeping with the head towards the south or the east; not under a beam — Vaastu consultant] (on screen: an unlabelled floor ring, south then east segment lit, tagged "illustration only")
4. [VERIFY: facing north or east while studying / working; light from the side — Vaastu consultant]
5. [VERIFY: moving the stove along the platform so the cook faces a preferred direction — Vaastu consultant]; [VERIFY: any gas line change by a trained gas fitter only — gas fitter / gas supplier]
6. [VERIFY: south-west room as the main bedroom, a lighter room as study / guest room; heavy cupboards and storage on the south or west side — Vaastu consultant] (on screen: back-right = south-west because the road side is north; the compass beside the tile shows it)
7. [VERIFY: load-bearing walls, beams, columns and new door / window openings — engineer] (on screen: a schematic column + beam inside one wall, not a real structural drawing)
8. [VERIFY: moving toilets and drains needs slope and pipe planning — plumber / engineer]
9. [VERIFY: advice wording on priorities (safety and structure → light, air, dryness → tradition; free / small / needs the engineer) — Vaastu consultant]
No sizes, distances, prices, percentages, colour names or direction charts appear anywhere.

## Shorts (2 cut points, 9:16 reframe)
- **Y47-A "Vaastu fixes without breaking walls"**: 1:18–1:37 (clear the clutter, bring in light) + 2:03–2:26 (turn the bed, turn the desk) + 2:43–2:51 (rooms swap roles) + 1:07–1:14 (ask your consultant for non-structural suggestions) ≈ 57 s, trim to ≈ 45 s.
- **Y47-B "Vaastu remedy myth"**: 2:59–3:08 (don't break or cut a wall without your engineer) + 3:23–3:42 (fear-based fixes, "tradition is guidance, not a guarantee", pause and get a second opinion) ≈ 28 s.

## Render (PC, RTX) — 4 chunks of ~66 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y47/full.html --from 0 --to 66.1 --frames y47f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y47/full.html --from 66.1 --to 132.2 --frames y47f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y47/full.html --from 132.2 --to 198.3 --frames y47f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y47/full.html --from 198.3 --to 264.38 --frames y47f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y47/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y47_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
