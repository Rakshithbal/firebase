# Y26 · How to sell online as a material dealer · package

Build: `kit3d/y26/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; add `?pal=warm` to the URL for the old warm look). Kits: the Y12 materials yard `kit3d/kit/shop.js` (read-only import) + new 3D-first kit `kit3d/kit/dealeronline26.js` (a generic phone and laptop with live screens, floating 3D catalogue tiles / profile card / bubbles, map pins, a search ripple, a delivery-area ring). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 172.36 s (2:52)**, end card from 169.56 s (2:49). Audio: `kit3d/y26/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y26/review/`.
Review: none required (no figures, platform rules or legal claims).

## Title options
1. How to Sell Online as a Building Material Dealer (Simple Steps)
2. Material Dealers: Get Found Online — Catalogue, Business Profile, Replies, Delivery
3. Selling Cement, Steel and Tiles Online: A Simple Guide for Dealers

## Description
Before many homeowners visit a building materials shop, they search on their phone. This video shows a simple way for material dealers to sell online without building a big website: a true catalogue of what you stock, a complete business profile on the maps people use, quick and clear replies with the quote written down, and delivery that is clear from the first message to the signed delivery note.

General guidance only. Screens shown are generic, not any real app or map. Never post fake reviews.

Chapters:
0:00 Opening
0:24 Why sell online
0:49 A simple catalogue
1:22 Your business profile
1:49 Quick replies
2:17 Clear delivery
2:40 Summary

#MaterialDealer #BuildingMaterials #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Why sell online | 0:24 |
| 2 | A simple catalogue | 0:49 |
| 3 | Your business profile | 1:22 |
| 4 | Quick replies | 1:49 |
| 5 | Clear delivery | 2:17 |
| 6 | Summary + end card | 2:40 (end card 2:49) |

## [VERIFY] list
None required (no figures, platform rules or legal claims). If billing, tax, delivery-charge or online-payment rules are added later, mark them [VERIFY] (CA confirms).
No prices (only "₹ —" and "call for today's rate"), no sales, order, review or reach numbers; units are generic ("per bag", "per kilo", "per piece", "per load", "per tin"); no platform names, logos, real app screens or real maps; bags and boxes are unbranded.

## Shorts (2 cut points, 9:16 reframe)
- **Y26-A "Dealers: start selling online today"**: 0:49–1:49 trimmed to ≈ 55 s (simple catalogue with units and "call for today's rate", business profile rows, keep hours right, thank reviewers).
- **Y26-B "Online mistake dealers make"**: 1:15–1:22 (a wrong catalogue: "out of stock · still listed" → "updated") + 1:49–2:17 (buyers message several shops; the clear, first answer usually gets the call; ready answers; quote in writing). ≈ 35 s.

## Render (PC, RTX) — 4 chunks of ~43 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y26/full.html --from 0 --to 43.09 --frames y26f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y26/full.html --from 43.09 --to 86.18 --frames y26f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y26/full.html --from 86.18 --to 129.27 --frames y26f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y26/full.html --from 129.27 --to 172.36 --frames y26f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y26/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y26_full_v1.mp4`
