# Y62 · CPVC, uPVC or PPR pipes — which goes where · package

Build: `kit3d/y62/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/pipes62.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 294.0 s (4:54)**, end card from 291.2 s (4:51). Audio: `kit3d/y62/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y62/review/`.
Review needed: **plumber / engineer** (which type suits which line, UV and burial advice, jointing, testing). Series: Honest Compare. Compares by **type** only; no brands, no logos, no ranking.

## Title options
1. CPVC, uPVC or PPR Pipes: Which Goes Where in Your House?
2. CPVC vs uPVC vs PPR (No Brands): Hot Lines, Cold Lines, Outdoor Lines
3. Don't Ask Which Pipe Is Best. Ask Which Pipe Goes Where

## Description
Your house has water pipes you'll never see again once the walls are plastered. Three names come up again and again: CPVC, uPVC and PPR. Most people ask which one is best. That's the wrong question. The right question is: which pipe goes where? We explain what each type is, which types are commonly used on hot lines, on cold lines and outside or underground, why drainage is its own system, how the joints are made (solvent cement and heat fusion, proper adapter fittings), and how to pressure-test and photograph the lines before anything is covered.

General information only, not plumbing or engineering advice. The pipe type for each line, UV protection, bedding and cover for buried lines, jointing methods, setting times and test pressures are decisions for your plumber, your engineer and the pipe maker's instructions.

Chapters:
0:00 Opening
0:29 Three pipes
1:23 Hot lines
2:18 Cold and outdoor lines
3:11 Joints
3:56 Test and record
4:33 Summary

#Plumbing #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Three pipes | 0:29 |
| 2 | Hot lines | 1:23 |
| 3 | Cold and outdoor lines | 2:18 |
| 4 | Joints | 3:11 |
| 5 | Test and record | 3:56 |
| 6 | Summary + end card | 4:33 (end card 4:51) |

## [VERIFY] list
1. [VERIFY: plain-language descriptions of CPVC (PVC treated with extra chlorine), uPVC (unplasticised PVC, rigid) and PPR (polypropylene, joined by heat); their typical uses for hot / cold / outdoor lines; uPVC generally not for hot water — plumber / engineer]
2. [VERIFY: drainage pipes as a separate kind from pressure supply pipes (gravity flow) — plumber / engineer]
3. [VERIFY: effect of hot water on pipes not made for it (softening, sagging, leaking at joints); CPVC and PPR as the usual hot-line choices; markings printed on pipes and fittings — plumber / engineer]
4. [VERIFY: solar-heater water can get very hot; pipe suitability for it — plumber / engineer]
5. [VERIFY: common choices for cold, outdoor and underground lines (uPVC outside/underground, CPVC or PPR inside); sunlight (UV) weakening some plastics and the need for a suitable type or a cover; bedding and enough soil cover for buried lines (no depths shown) — plumber / engineer]
6. [VERIFY: drainage as its own system — bigger pipes, laid with a slope, cleaning points / inspection chambers (no slope figures) — plumber / engineer]
7. [VERIFY: solvent-cement jointing steps for CPVC / uPVC (cut straight, clean, coat, push) and letting it set before water goes on (no times); heat-fusion jointing for PPR and the risk of weak joints from wrong heat or timing — plumber / engineer]
8. [VERIFY: proper adapter / transition fittings where two pipe types meet or plastic meets a metal tap, instead of extra tape and force — plumber / engineer]
9. [VERIFY: pressure testing with a gauge before tiles or plaster, joints open to see, closing walls only when it holds (no test pressure or duration on screen); photographing walls with a tape in frame; checking the pipe type printed on delivered pipes — plumber / engineer]
No brand names or logos, prices, pressure or temperature ratings, pipe sizes, classes, test pressures or durations, setting times, burial depths or slope figures appear anywhere. Sample labels show only the type name ("CPVC", "uPVC", "PPR", "DRAIN"); printed lines on pipes are blank blocks; the gauge dial has ticks but no numbers; the drawing board is marked "SAMPLE" with "type __" tags; the order card has blank fields. Cards carry "how long: as the maker and your plumber say" and "test pressure + how long: your plumber / engineer".

## Shorts (2 cut points, 9:16 reframe)
- **Y62-A "Which pipe goes where?"**: hook 0:11–0:18 ("Most people ask which one is best… which pipe goes where?", board flips red → orange) + 4:33–4:51 (summary: all runs glow, checklist ticks) + 3:05–3:10 ("mark every line, and its pipe type, on the drawing") ≈ 40 s. Hook text "Three pipe names. The question isn't which is best."
- **Y62-B "Test the pipes before the tiles"**: 3:56–4:24 (S5_1–S5_5: gauge attaches and holds, drip fixed, tiles slide on, phone photo with tape, photo folder) ≈ 29 s, hook "A leak under new tiles means breaking new tiles." over S5_1.

## Render (PC, RTX) — 4 chunks of 73.5 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y62/full.html --from 0 --to 73.5 --frames y62f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y62/full.html --from 73.5 --to 147 --frames y62f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y62/full.html --from 147 --to 220.5 --frames y62f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y62/full.html --from 220.5 --to 294 --frames y62f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y62/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y62_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
