# Y16 · 30x40 G+2 house plan with rental floors · package

Build: `kit3d/y16/full.html` (BNB tile style, Y09–Y13 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/rental16.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 286.2 s (4:46)**, end card from 283.4 s (4:43). Audio: `kit3d/y16/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y16/review/`.
Review needed: **engineer** (structure, stair, services). Approvals: **local authority**. Layout is a generic example; no setbacks, heights, stair sizes, FAR, rents or costs are shown.

## Title options
1. 30x40 G+2 House Plan with Rental Floors (Plan This First)
2. G+2 on a 30x40 Plot: Separate Entries, Structure, Services and Approvals for Rental Floors
3. Building Rental Floors on 30x40? Avoid These Owner–Tenant Problems

## Description
Planning a G+2 on a 30x40 plot, with one floor for your family and two to rent out? This video shows how to make each floor work like its own small home: why rental floors make sense and which floor to live on, a separate entry stair so tenants never pass through your home, a structure designed for three floors from day one, separate meters, water lines and a plumbing shaft you can reach from outside, and why the plan should be approved as separate homes.

General information only, using a generic example layout. Confirm every structural decision with a qualified engineer, and check approvals, meters and connections with your local authority and local electricity and water offices. Rules differ between towns and change over time.

Chapters:
0:00 Opening
0:28 Why rental floors
1:17 Separate entries
2:04 Structure
2:52 Services
3:45 Approvals
4:26 Summary

#30x40HousePlan #RentalHouse #G2House #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Why rental floors | 0:28 |
| 2 | Separate entries | 1:17 |
| 3 | Structure | 2:04 |
| 4 | Services | 2:52 |
| 5 | Approvals | 3:45 |
| 6 | Summary + end card | 4:26 (end card 4:43) |

## [VERIFY] list
1. [VERIFY: whether G+2 is allowed on a 30x40 plot for the road width — local authority]
2. [VERIFY: stair width and safety requirements for a G+2 residential building — engineer / building bye-laws]
3. [VERIFY: soil test and structural design for G+2 on a 30x40 plot — engineer]
4. [VERIFY: separate electricity meters per home — local electricity supply company]
5. [VERIFY: separate water connections per home — local body]
6. [VERIFY: pipe and drain sizing for three homes — engineer]
7. [VERIFY: how multi-unit residential plans are treated; completion / occupancy certificate needed before final connections — local authority]
No numbers appear on screen: the approval chips (floors · setbacks · coverage · height · parking · number of homes) carry no values; the plan, soil and certificate boards are marked SAMPLE.

## Shorts (2 cut points, 9:16 reframe)
- **Y16-A "Rental floors on 30x40: plan this first"**: 1:17–2:04 trimmed to ≈ 40 s (hook "Renting out floors? Start with the stairs." → red middle stair slides to the side, teal arrows up to each door, small separate gate; keep "your engineer and architect size it").
- **Y16-B "Rental floor mistake: shared plumbing"**: 3:09–3:45 (S4_3–S4_5: one shared red pipe → three separate teal lines from one tank per home → reachable shaft with access panels). ≈ 35 s; hook "One pipe, three families, endless fights."

## Render (PC, RTX) — 4 chunks of ~72 s (the video is 4:46), can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y16/full.html --from 0 --to 72 --frames y16f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y16/full.html --from 72 --to 144 --frames y16f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y16/full.html --from 144 --to 216 --frames y16f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y16/full.html --from 216 --to 286.2 --frames y16f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y16/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y16_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
