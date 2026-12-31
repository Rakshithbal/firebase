# Y25 · How NRIs can verify property remotely · package

Build: `kit3d/y25/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; reuses the Y11 kit `kit3d/kit/nri.js` read-only (house, globe, flight arc) plus the new 3D-first kit `kit3d/kit/nriverify25.js`: SAMPLE document cards, a folder, a local-advocate desk with lamp, file trays and stamp (no people), a magnifier, a live video-inspection phone, a boundary trace with gate and marker pins, a neighbour's wall, a bank-channel pipe with three gate valves, a broker side pipe, a verified glow). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 180.39 s (3:00)**, end card from 177.59 s (2:57). Audio: `kit3d/y25/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y25/review/` (15 stills + `y25_contact_sheet.jpg`).
Review: **advocate (legal)** — required before publishing.

## Title options
1. How NRIs Can Verify Property Remotely (Before You Pay)
2. Buying Property in India from Abroad? How to Check It's Real
3. NRI Property Checks: Documents, Advocate, Video Inspection, Safe Payments

## Description
You've found a plot or a flat back home, but you're thousands of kilometres away. How do you know it's real, and that the seller actually owns it? This video walks through a simple way to check one property from abroad: the documents to ask for, what your own local advocate checks, how to run a proper live video inspection, how to pay in safe steps, and the red flags that mean "stop and check again".

General information, not legal advice. Document names, checks and payment steps can differ by state and by property. Before you sign or pay, confirm everything with an advocate. For the rules on what NRIs may buy and how they can pay, watch our Y11 video.

Chapters:
0:00 Opening
0:25 Documents
0:56 Your own advocate
1:27 Video inspections
1:57 Paying in safe steps
2:26 Red flags
2:48 Summary

#NRIProperty #PropertyVerification #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Documents | 0:25 |
| 2 | Your own advocate | 0:56 |
| 3 | Video inspections | 1:27 |
| 4 | Paying in safe steps | 1:57 |
| 5 | Red flags | 2:26 |
| 6 | Summary + end card | 2:48 (end card 2:57) |

## [VERIFY] list
1. **Which documents are usually needed to check title, and their correct local names** in Karnataka (sale deed / title deed, earlier deeds, encumbrance certificate = "loans / claims check", tax receipts, khata / property record, approved plan). On screen they are generic SAMPLE cards with "[confirm with an advocate]". — **advocate**
2. **What a local advocate's title check usually covers and where records are searched** (official records vs copies; loans, pending cases, true owner; names, survey number and measurements matching). — **advocate / sub-registrar office**
3. **Site-check and encroachment advice wording** (live video walk of the boundary, neighbour's wall inside the line, occupants, trusted visit with dated photos). — **advocate**
4. **Staged payments**, a token only after the advocate's report, paying only to the registered owner's account through the bank, written receipts, refund terms in the agreement. — **advocate**
5. **Red-flag list wording** (avoids a live call, no originals for the advocate, name mismatch, someone living there, "other buyers" pressure). — **advocate**

No fees, timelines, rates, legal section numbers or complete document lists appear. Every document on screen says SAMPLE · NOT A REAL DOCUMENT; the phone screen is a generic sample view (no real app). No people (the advocate is shown only as a desk), no logos, no real maps.

## Shorts (2 cut points, 9:16 reframe)
- **Y25-A "NRIs: verify property from abroad"**: 0:25–1:57 trimmed to ≈ 55 s (documents to your own advocate 0:25–0:55, own advocate 0:56–1:06, the live boundary walk 1:33–1:48, then the S6 summary line 2:48–2:53).
- **Y25-B "Remote buying red flag"**: 2:26–2:48 (a seller who avoids a live call or won't show originals: stop and check again) + the close 2:52–2:57. ≈ 27 s.

## Render (PC, RTX) — 4 chunks of ~45 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y25/full.html --from 0 --to 45.1 --frames y25f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y25/full.html --from 45.1 --to 90.2 --frames y25f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y25/full.html --from 90.2 --to 135.3 --frames y25f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y25/full.html --from 135.3 --to 180.39 --frames y25f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y25/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y25_full_v1.mp4`
