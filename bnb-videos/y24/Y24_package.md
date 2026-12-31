# Y24 · Guidance value in Karnataka explained · package

Build: `kit3d/y24/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/guidance24.js`: the 30×40 plot with a cream house, a BLANK sample guidance-value signboard, area zones, price tags on stands, a balance scale, SAMPLE receipt / deed cards, a generic website board, a sub-registrar counter block, a budget bar and a receipts folder). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 179.46 s (2:59)**, end card from 176.66 s (2:56). Audio: `kit3d/y24/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y24/review/`.
Review: **advocate (legal)**; sub-registrar office for process. General information, not legal advice.

## Title options
1. Guidance Value in Karnataka Explained (Before You Register a Property)
2. Guidance Value vs Market Value: How Stamp Duty Is Worked Out in Karnataka
3. Buying Property in Karnataka? Check the Guidance Value First

## Description
Buying a plot or a house in Karnataka? Before you agree on a price, you'll hear about the guidance value — the minimum value the state uses at registration. This video explains what it is, how it links to stamp duty and the registration fee, where to check the current figure, how it differs from market value and bank valuations, and a few simple tips to avoid surprises.

General information only, not legal advice. No values or rates are shown — they change. Confirm the current guidance value, rates and your options with an advocate or the sub-registrar office.

Chapters:
0:00 Opening
0:20 What it is
0:47 Stamp duty
1:20 Where to check
1:47 Market vs guidance value
2:18 Tips
2:44 Summary

#GuidanceValue #Karnataka #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What it is | 0:20 |
| 2 | Stamp duty | 0:47 |
| 3 | Where to check | 1:20 |
| 4 | Market vs guidance value | 1:47 |
| 5 | Tips | 2:18 |
| 6 | Summary + end card | 2:44 (end card 2:56) |

## [VERIFY] list
1. Definition of guidance value; that it is fixed by the state government; variation by area, street, property type and land vs building; periodic revision — **advocate**.
2. Stamp duty and registration fee generally calculated on the higher of the guidance value and the price in the sale deed; current rates — **advocate / sub-registrar office**.
3. That the Department of Stamps and Registration publishes guidance values on its official website; that the jurisdictional sub-registrar office can confirm them; details needed to look one up (village / ward, survey / property no., property type) — **advocate / sub-registrar office**.
4. Market value vs guidance value; bank valuations for loans; options when the market price is below the guidance value — **advocate**.
5. Risks of under-declaring the sale price (legal and tax trouble) and the tip wording — **advocate / CA**.
On screen: no guidance values, rates, percentages, section numbers, portal names, logos or real maps. All documents are marked "SAMPLE · NOT A REAL DOCUMENT"; price tags carry only a blank ₹ line; the website board says "official website · generic".

## Shorts (2 cut points, 9:16 reframe)
- **Y24-A "Guidance value in 30 seconds"**: 0:20–0:47 (what it is, set area by area) + 1:20–1:35 (where to check) ≈ 42 s.
- **Y24-B "The stamp duty surprise to avoid"**: 0:47–1:20 (duty usually on the higher of guidance value or deed price; a lower deal may not mean lower duty) ≈ 33 s.

## Render (PC, RTX) — 4 chunks of ~45 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y24/full.html --from 0 --to 45 --frames y24f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y24/full.html --from 45 --to 90 --frames y24f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y24/full.html --from 90 --to 135 --frames y24f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y24/full.html --from 135 --to 179.46 --frames y24f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y24/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y24_full_v1.mp4`
