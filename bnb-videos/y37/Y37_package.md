# Y37 · How to become a verified seller online · package

Build: `kit3d/y37/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; add `?pal=warm` to the URL for the old warm look). Kits: the Y26 kit `kit3d/kit/dealeronline26.js` (Y12 yard via `shop.js`, generic phone, floating 3D cards, pins; read-only import) + new 3D-first kit `kit3d/kit/verified37.js` (a generic 3D verification shield that fills in teal, an open "PAPERS" file box, a bank box with a coin slot, dotted 3D arcs, wide strips). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 177.27 s (2:57)**, end card from 174.47 s (2:54). Audio: `kit3d/y37/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y37/review/`.
Review: **BNB team** (verification steps, documents usually asked for, badge removal), **CA** (registration and tax wording).

## Title options
1. How to Become a Verified Seller Online (Building Material Dealers)
2. Verified Seller: Documents, Checks and Listings That Build Trust
3. Material Dealers: Get Verified Online and Keep the Buyer's Trust

## Description
When a homeowner buys cement or steel online, they can't touch it first or walk into your shop. Before they order, they look for one thing: a sign that you're a real business. This video explains why verification matters, the documents marketplaces usually ask for, the checks to expect, how to list what you really sell, and how to keep that trust.

General guidance only. Screens and documents shown are generic samples, not any real platform. What a platform asks for varies — ask your CA which registrations your business needs. Never borrow papers, and never post fake reviews.

Chapters:
0:00 Opening
0:24 Why verification matters
0:50 The documents
1:26 The checks
1:56 Listing well
2:19 Keeping the trust
2:44 Summary

#MaterialDealer #VerifiedSeller #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Why verification matters | 0:24 |
| 2 | The documents | 0:50 |
| 3 | The checks | 1:26 |
| 4 | Listing well | 1:56 |
| 5 | Keeping the trust | 2:19 |
| 6 | Summary + end card | 2:44 (end card 2:54) |

## [VERIFY] list
1. Documents marketplaces usually ask for (business/trade registration, tax registration, owner ID and address proof, business bank account, shop-front photos) and that name / address mismatches commonly delay approval — **BNB team** confirms (ch2, 0:50–1:26).
2. Which registrations, including GST, a building-materials dealer needs — **CA** confirms (ch2, 1:00–1:26; on screen only "such as GST, where it applies" + "ask your CA").
3. Typical verification checks (phone code, small test deposit, call or visit) and BNB's own seller-verification steps, if any — **BNB team** confirms (ch3, 1:26–1:56). No BNB-specific step is shown; add only what the BNB team confirms.
4. That a platform may remove verification after repeated complaints — **BNB team** confirms (ch5, 2:22–2:31; phrased "sometimes … can").
No prices (only "₹ —"), fees, timelines, sales, review or ranking numbers; the verification code shows dots, never digits; documents are SAMPLE cards with blank lines; no platform names, logos, real app screens or real maps; bags and boxes are unbranded; no promise that a badge brings orders.

## Shorts (2 cut points, 9:16 reframe)
- **Y37-A "Verified seller: what it takes"**: 0:00–0:08 (hook "they can't walk into your shop") + 0:50–1:26 trimmed (papers that match, business bank account, ask your CA) + 1:29–1:34 (code + test deposit) + 1:50–1:55 (never borrow papers). ≈ 35 s.
- **Y37-B "Seller mistake that loses trust"**: 2:01–2:05 (actual stock vs a copied photo that flips to a different product) + 2:14–2:19 (exactly what the listing shows) + 0:08–0:13 (they look for a real business). ≈ 30 s; hook card "This photo just lost you a buyer."

## Render (PC, RTX) — 4 chunks of ~44 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y37/full.html --from 0 --to 44.32 --frames y37f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y37/full.html --from 44.32 --to 88.64 --frames y37f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y37/full.html --from 88.64 --to 132.95 --frames y37f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y37/full.html --from 132.95 --to 177.27 --frames y37f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y37/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y37_full_v1.mp4`
