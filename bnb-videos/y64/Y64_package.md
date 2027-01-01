# Y64 · River sand or M-sand — what to use where (Honest Compare) · package

Build: `kit3d/y64/full.html` (BNB tile style, Y23/Y48 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/sand64.js`: two sand heaps on the lifted tile (warm river sand, grey M-sand) with name stakes, a riverbed strip with water flowing past rounded grains, a simple stone-crusher outline (hopper, screen, wash spray, grains out), two magnifier discs (rounded vs angular grains), two mixing trays + a tipping water jug, clear jars on stands with sand and silt layers, a hand sieve with falling dust, three job boards CONCRETE · MASONRY · PLASTER with blank "[sand type] from your engineer" tags and a slab / brick wall / plastered panel behind them, red pour arcs vs three job heaps on teal rings, a plain tipper truck with a blank name board, stones and a root on a dumped heap, a mud patch vs a clean hard base beside a drain, a checklist board). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 185.91 s (3:06)**, end card from 183.11 s (3:03). Audio: `kit3d/y64/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y64/review/`.
Review: **engineer** (sand types, grain shape and workability, water, jar check, sand per job, delivery checks); **local authority** for the line on local rules for river sand.

## Title options
1. River Sand or M-Sand? What to Use Where (House Construction)
2. M-Sand vs River Sand: The Real Question Isn't the Name
3. River Sand vs M-Sand — Grains, a Jar Check, and Which Sand for Which Job

## Description
River sand or M-sand? Ask around and you'll hear strong opinions both ways, but the name on the truck doesn't tell you whether the sand is any good. This video explains where each one comes from, how the grains differ and why that changes how a mix behaves, a simple jar check you can do on site as a first look, why concrete, masonry mortar and plaster may each need a different sand, and why every load needs a look when it arrives.

General information only. No brands, suppliers, prices, grading zones, particle sizes, silt percentages, mix ratios or water amounts are given or recommended. Ask your engineer which sand suits each job, and check local rules on sand with your local authority.

Chapters:
0:00 Opening
0:21 Where each one comes from
0:51 Grains and the mix
1:28 The jar check
1:55 Which sand for which job
2:28 Check every load
2:51 Summary

#HouseConstruction #MSand #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Where each one comes from | 0:21 |
| 2 | Grains and the mix | 0:51 |
| 3 | The jar check | 1:28 |
| 4 | Which sand for which job | 1:55 |
| 5 | Check every load | 2:28 |
| 6 | Summary + end card | 2:51 (end card 3:03) |

## [VERIFY] list
1. Plain-language definitions: river sand = natural sand from riverbeds, rolled by water; M-sand = manufactured sand, crushed hard stone, screened and often washed — **engineer**.
2. River sand is harder to get in many areas and local rules may control where it can be taken from; "one reason M-sand is now widely used" — **local authority / engineer** (on screen only as "[local rules on sand · check with your local authority]").
3. Grain shape (river sand usually smooth and rounded, M-sand usually sharper and angular) and its effect on workability (rounded flows more easily, angular can lock together but feel stiffer); the engineer may adjust the mix for the sand — **engineer**.
4. Extra water added on site to ease a stiff mix can weaken concrete and mortar — **engineer**.
5. Too much silt, clay or fine dust can weaken the mix; the jar check (sand + water, shake, let stand; sand settles, silt on top) is a first look only, not a lab test; a thick top layer → show the engineer and ask about a proper test — **engineer**.
6. Concrete, masonry mortar and plaster may each need a different sand; plaster often needs finer, cleaner sand; concrete needs sand that works with the stone and cement; both river sand and M-sand can be used for each job if the quality suits — **engineer**.
7. Delivery checks (matches the order; mud, stones, roots, lots of dust; quick jar check) and storing sand on a clean hard base away from drains — **engineer**.
No brands, suppliers, logos, prices or "cheaper" claims, grading zones, particle sizes, silt percentages, mix ratios, water amounts or sand-mining rules appear anywhere on screen or in the VO. Job-board tags are blank ("[sand type] from your engineer"); the truck's name board is blank.

## Shorts (2 cut points, 9:16 reframe)
- **Y64-A "River sand vs M-sand: the real question"**: 0:06–0:10 (the name on the truck doesn't tell you) + 0:51–1:01 (grain shapes under the magnifiers) + 2:21–2:27 (ask your engineer to name the sand for each job) + 2:51–3:02 (the real question: is this load clean, is it right for this job). ≈ 35 s; hook "The name on the truck doesn't tell you much."
- **Y64-B "Don't add water to a stiff M-sand mix"**: 1:02–1:27 (rounded flows, angular stiffer → engineer may adjust the mix → the mistake: extra water → can weaken concrete and mortar, ask first). ≈ 25–30 s; hook "Mix feels too stiff? Don't reach for the water."

## Render (PC, RTX) — 4 chunks of ~46.5 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y64/full.html --from 0 --to 46.48 --frames y64f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y64/full.html --from 46.48 --to 92.96 --frames y64f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y64/full.html --from 92.96 --to 139.43 --frames y64f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y64/full.html --from 139.43 --to 185.91 --frames y64f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y64/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y64_full_v1.mp4`
