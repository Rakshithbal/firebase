# Y67 · Slab casting day — checks before the concrete arrives (Mistake of the Week) · package

Build: `kit3d/y67/full.html` (BNB tile style, Y23/Y48 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/slab67.js`: a cream ground-floor shell carrying a roof slab under construction on the lifted tile — plywood shuttering plates on timber joists and a forest of steel props on base plates (a sagging plate, an open joint with a drip, a prop tilted on a broken brick, teal cross-braces), edge boards, a steel mesh of 3D bars flat on the plates (red) or lifted on cube cover blocks (teal), top bars on chairs, a plank walkway, ghost footprints, orange conduits to ceiling boxes (one missing, one floating, teal ties), pipe sleeves, a stair-opening box with extra bars round it, a red cut mark, a pour front with a red cold-joint line, a plain drum mixer (no brand) + water hose, cube moulds on a stand, air bubbles, ponding cells with water, wet sacks, a hot sun, fine cracks, a ghost dip; 3D boards: drawing, plan, readiness list, label, calendar, "who waters it?", written prop card, checklist). The camera flies under the slab (free camera blended from the rig) for the "look up" shots. Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 281.5 s (4:42)**, end card from 278.7 s (4:39). Audio: `kit3d/y67/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y67/review/`.
Review: **engineer** (every check; electrician for conduits).

## Title options
1. Slab Casting Day: 5 Checks Before the Concrete Arrives
2. Don't Pour Your Roof Slab Until You Check These 5 Things
3. Slab Day Checklist: Props, Cover Blocks, Conduits, the Pour and Curing

## Description
Slab day feels like a celebration — by evening, the house has a roof. But once the concrete is in, the steel, the gap under it and the pipes and wires are hidden for good. This video walks the slab-day checklist in the order you'd walk it: the shuttering and props, the steel and its cover blocks, conduits and openings, the pour itself, and curing afterwards — and when to stop and ask your engineer.

General information only. No cover sizes, bar sizes or spacing, concrete grades, water amounts, strengths, curing days, prop-removal times or pour timings are given. Every value is "as your drawing says" — confirm each check with your engineer.

Chapters:
0:00 Opening
0:29 Shuttering and props
1:11 Steel and cover
2:05 Conduits and openings
2:44 The pour
3:30 Curing and props
4:17 Summary

#HouseConstruction #SlabCasting #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Shuttering and props | 0:29 |
| 2 | Steel and cover | 1:11 |
| 3 | Conduits and openings | 2:05 |
| 4 | The pour | 2:44 |
| 5 | Curing and props | 3:30 |
| 6 | Summary + end card | 4:17 (end card 4:39) |

## [VERIFY] list
1. Shuttering and prop checks: plates level with no sagging, no gaps at joints, props straight on firm bearing (not loose soil / broken bricks), braced; a sinking or slipping prop can leave a dip; engineer checks and approves before the first load — **engineer**.
2. How missing cover leads to moisture reaching steel, rust, swelling and cracking; cover blocks under the bars and at the edges, spread across the mesh; cover amount as per the drawing; steel checked against the drawing (bars, spacing, extra bars around openings); planks to walk on and supports (chairs) under top bars — **engineer**.
3. Conduits for fans/lights, sleeves for pipes and openings for stairs/ducts laid before the pour; points marked on the plan room by room and checked on the slab; conduits tied down so they don't float or shift; never cutting bars to make room for a pipe — **engineer / electrician**.
4. What a cold joint is and why a slab pour shouldn't stop halfway; readiness the day before (material, workers, mixer, backup machine, water); the concrete the drawing asks for and how it's checked on site (e.g. cube samples for testing); extra water making concrete weaker once set; compaction so no air pockets remain; where to stop if a stop is needed is the engineer's decision — **engineer**.
5. Early drying reducing strength and causing fine cracks; ponding (raised edges kept filled with water) and wet sacks as slab curing methods; curing duration and method are the engineer's call; who waters it agreed before slab day; prop removal time and order decided by the engineer, in writing — **engineer**.
No cover sizes, bar sizes, spacing, grades, water amounts, strengths, curing days, prop-removal times, pour timings or percentages appear anywhere on screen or in the VO. Tags are blank ("[cover: as your drawing says]", "[date · part of house]", "[days: ask your engineer]", "[when and in what order: your engineer]"); the mixer carries no brand; no people or faces.

## Shorts (2 cut points, 9:16 reframe)
- **Y67-A "Steel touching the shuttering"**: 1:22–1:47 (bars touch the shuttering → no cover → moisture, rust and cracks → cover blocks under the bars and at the edges → spread across the mesh; how much cover, the drawing says). ≈ 25 s + hook ≈ 30 s; open on the hook "If the steel touches the plates, there's no concrete protecting it."
- **Y67-B "Slab day: 3 checks before the concrete truck arrives"**: 0:05–0:14 (hook: once the concrete is in, everything inside is hidden for good) + 1:04–1:10 (engineer approves shuttering and props) + 1:33–1:40 (cover blocks under the bars) + 2:23–2:30 (mark every point on the plan, check the slab) + 4:00–4:07 (agree who waters it), trimmed to ≈ 40 s; hook "After today, this steel is hidden for good."

## Render (PC, RTX) — 4 chunks of ~70 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y67/full.html --from 0 --to 70.38 --frames y67f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y67/full.html --from 70.38 --to 140.76 --frames y67f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y67/full.html --from 140.76 --to 211.14 --frames y67f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y67/full.html --from 211.14 --to 281.52 --frames y67f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y67/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y67_full_v1.mp4`
