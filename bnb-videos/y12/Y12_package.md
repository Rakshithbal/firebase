# Y12 · How to sell construction materials as a dealer · package

Build: `kit3d/y12/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new kit `kit3d/kit/shop.js`). Draft voice: Kokoro `am_michael` (real audio, made in the cloud session).
**Total duration: 179.31 s (2:59)**, end card from 176.51 s. Audio: `kit3d/y12/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y12/review/`.
Review: none needed for the business advice; the billing point is a CA check (below).

## Title options
1. How to Sell Construction Materials as a Dealer (and Win Repeat Buyers)
2. Building Materials Shop: 5 Habits That Earn Homeowners' Trust
3. Dealers: Why Buyers Walk Away, and How to Bring Them Back

## Description
Run a building materials shop? Every homeowner who walks in is spending on the biggest thing they'll ever buy, and they are nervous about money and quality. This video walks through five habits that build trust: understanding what buyers really want, clear pricing, proper bills, honest delivery promises, and keeping repeat customers through every stage of their house.

General guidance only. Ask your CA what your bills must show and which records you must keep.

Chapters:
0:00 Opening
0:23 What buyers want
0:52 Clear pricing
1:22 Billing
1:47 Delivery promises
2:17 Repeat customers
2:49 Summary

#BuildingMaterials #DealerTips #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What buyers want | 0:23 |
| 2 | Clear pricing | 0:52 |
| 3 | Billing | 1:22 |
| 4 | Delivery promises | 1:47 |
| 5 | Repeat customers | 2:17 |
| 6 | Summary + end card | 2:49 (end card 2:56) |

## [VERIFY] list
1. [VERIFY: what a bill / tax invoice must show (item, quantity, rate, total, tax shown separately where it applies) and which records a dealer must keep — CA]
No prices, margins, income or sales numbers appear anywhere; the price board and bill show "₹ —".

## Shorts (2 cut points, 9:16 reframe)
- **Y12-A "Dealers: the habit that brings repeat buyers"**: 2:17–2:49 (stages, customer record, call before the next stage, families talk). ≈ 32 s.
- **Y12-B "Why buyers walk away from dealers"**: 1:04–1:22 (hidden extras, surprise at billing) + 1:47–1:55 (late truck, masons idle). ≈ 26 s.

## Render (PC, RTX) — 4 chunks of ~47 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y12/full.html --from 0 --to 47 --frames y12f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y12/full.html --from 47 --to 94 --frames y12f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y12/full.html --from 94 --to 141 --frames y12f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y12/full.html --from 141 --to 179.31 --frames y12f_d
```
Merge the four folders (frames are numbered absolutely) and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y12/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y12_full_v1.mp4`

## Re-voicing later
`python y12/make_vo.py <kokoro folder>` → `python y12/make_audio.py` → copy `y12/timing.json` to `kit3d/y12/` and encode `y12/final_mix.wav` to `kit3d/y12/audio_full.m4a`. Beats follow word times.
