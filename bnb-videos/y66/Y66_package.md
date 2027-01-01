# Y66 · Granite or quartz for the kitchen counter · package

Build: `kit3d/y66/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/counter66.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 176.19 s (2:56)**, end card from 173.39 s (2:53). Audio: `kit3d/y66/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y66/review/`.
Review needed: **supplier** (engineer for the support line). Series: Honest Compare. Compares by **type** only (materials only: stains, heat, edges, joints); no brands, no logos, no ranking, no kitchen layout / Vaastu (that's Y31).

## Title options
1. Granite or Quartz for Your Kitchen Counter? Stains, Heat, Edges and Joints
2. Granite vs Quartz Countertops: How Each Behaves in an Indian Kitchen (No Brands)
3. Turmeric, Hot Pans, Heavy Vessels: Granite or Quartz?

## Description
Your kitchen counter will meet turmeric, hot vessels and a heavy knife almost every day. Granite and quartz both look great in a showroom, so the real question is how they behave in your kitchen. We cut both samples open to see what they are (natural stone vs crushed quartz held in a resin binder), then test stains with turmeric and oil, heat with a hot pan straight from the stove, edges with a heavy vessel (sharp vs rounded), and joints on an L-shaped counter: where they fall, filler and support under the slab.

General information only, not supplier or engineering advice. Stain, heat, chip and joint behaviour differ from stone to stone and product to product: test a sample the way you cook and confirm the details with your supplier (and your engineer for support under the slab).

Chapters:
0:00 Opening
0:21 What they are
0:47 Stains
1:25 Heat
1:46 Edges
2:11 Joints
2:38 Summary

#KitchenCounter #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What they are | 0:21 |
| 2 | Stains | 0:47 |
| 3 | Heat | 1:25 |
| 4 | Edges | 1:46 |
| 5 | Joints | 2:11 |
| 6 | Summary + end card | 2:38 (end card 2:53) |

## [VERIFY] list
1. [VERIFY: granite as quarried, polished natural stone where no two slabs look exactly the same; engineered quartz as crushed quartz mixed with a resin binder and pressed into slabs in a factory, with a more even look from slab to slab — supplier]
2. [VERIFY: granite has tiny pores and how much it soaks up depends on the stone; lighter stones may show stains more; some suppliers suggest a sealer and resealing from time to time (no interval stated on screen or in VO) — supplier]
3. [VERIFY: quartz generally less porous, spills tend to stay on the surface; wiping turmeric and lemon quickly; a mild cleaner the supplier suggests; the turmeric-and-oil sample test as a home check — supplier]
4. [VERIFY: granite generally handles heat well; the resin in quartz can be marked or discoloured by a very hot vessel placed straight from the flame; keep a stand / trivet near the stove, no hot pressure cooker left on the counter, a good habit on granite too — supplier]
5. [VERIFY: both materials are hard but a heavy vessel knocked on a thin or sharp edge can chip either one; a slightly rounded edge usually chips less than a sharp one; edge shapes offered; whether small chips can be repaired; not cutting directly on the counter — supplier]
6. [VERIFY: slabs come in limited sizes, so a long or L-shaped counter usually needs at least one joint; how many joints and where; a joint next to the sink or stove takes the most water and heat; tight joints with a matched filler — supplier]
7. [VERIFY: the slab fully supported underneath, especially around the sink cut-out — supplier / engineer]
No brand names or logos, prices, thicknesses, slab sizes, temperatures, porosity or hardness figures, sealing intervals or standard numbers appear anywhere. Sample thickness, top thickness and the counter proportions are exaggerated for readability (not to scale). Stone patterns are generic canvas speckles, not real named stones.

## Shorts (2 cut points, 9:16 reframe)
- **Y66-A "Granite or quartz: the turmeric test"**: 0:47–1:24 (S2_1–S2_5: drops fall on both samples, the granite halo spreads red, the quartz drops bead, the wipe, "test a sample" board, fresh drops, wait ring, wipe; trim S2_2's sealer sentence if it runs long) ≈ 30–36 s; hook "Your counter meets turmeric every day. Test for that." over the drops falling (0:49).
- **Y66-B "Quartz and hot pans"**: 1:25–1:46 (S3_1–S3_4: hot pan from the stove onto granite, then quartz, the pale ring in red, the trivet slides in teal, a trivet on granite too) ≈ 21 s + hook ≈ 25–30 s; hook "Putting a hot pan straight on quartz?" over the pan lifting off the stove (1:25).

## Render (PC, RTX) — 4 chunks of 44.0475 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y66/full.html --from 0 --to 44.0475 --frames y66f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y66/full.html --from 44.0475 --to 88.095 --frames y66f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y66/full.html --from 88.095 --to 132.1425 --frames y66f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y66/full.html --from 132.1425 --to 176.19 --frames y66f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y66/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y66_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
