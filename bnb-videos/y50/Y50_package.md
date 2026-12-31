# Y50 · Property registration charges in Karnataka · package

Build: `kit3d/y50/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`. Add `?pal=warm` to the URL for the old warm look. It imports the Y24 kit `kit3d/kit/guidance24.js` read-only (house, price tags, sub-registrar counter, cards, folder) and adds the new 3D-first kit `kit3d/kit/regcharges50.js`: a SAMPLE cost tower (price · stamp duty · registration fee · cess / surcharge / scanning-copies slabs, all with blank amounts), an arrow, a generic payment screen board, a receipt printer, a generic payment card, a blocked red path to a "personal account" card, and a segmented budget bar). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 176.40 s (2:56)**, end card from 173.60 s (2:53). Audio: `kit3d/y50/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y50/review/`.
Review: **advocate (legal)**; sub-registrar office for charges and payment; bank / CA for the loan line. General information, not legal or tax advice.

## Title options
1. Property Registration Charges in Karnataka Explained (Stamp Duty, Fee & Extras)
2. Buying Property in Karnataka? Budget for Registration Charges First
3. Stamp Duty, Registration Fee and Hidden Extras: What You Pay at Registration

## Description
You've agreed on a price for a plot or a house, but the price isn't the full cost. At registration you'll usually pay stamp duty, a registration fee and a few smaller charges. This video explains what each one is, how the guidance value links in, how payment usually works online, and how to budget for it all so registration day holds no surprises.

General information only, not legal or tax advice. No rates or amounts are shown because they change. Confirm the current charges, the payment route and your budget with an advocate or the sub-registrar office.

Chapters:
0:00 Opening
0:27 Stamp duty
0:54 Registration fee
1:19 Guidance value
1:44 Paying online
2:12 Budgeting
2:41 Summary

#RegistrationCharges #StampDuty #Karnataka #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Stamp duty | 0:27 |
| 2 | Registration fee | 0:54 |
| 3 | Guidance value (recap, links to Y24) | 1:19 |
| 4 | Paying online | 1:44 |
| 5 | Budgeting | 2:12 |
| 6 | Summary + end card | 2:41 (end card 2:53) |

## [VERIFY] list
1. That registration in Karnataka generally involves stamp duty, a registration fee and smaller additional charges. **Advocate / sub-registrar office**.
2. Stamp duty definition (a state tax on the document); that it is usually the largest part; that it is a rate on the property's value; that the rate varies by document type (sale, gift, lease); that the state sets and revises rates. **Advocate / sub-registrar office**.
3. Registration fee basis (usually on the property's value); which additional charges currently apply (cess, surcharge, scanning / copy fees, others). **Sub-registrar office / advocate**.
4. That duty and fee are generally calculated on the higher of the guidance value and the deed price. **Advocate / sub-registrar office**.
5. That charges can usually be paid online through the official state system before visiting the sub-registrar office; that time slots can be booked; what to check before paying (property details, value, names); the correct payment route; keeping receipts. **Sub-registrar office / advocate**.
6. That the buyer usually pays the charges unless the agreement says otherwise; whether home loans usually cover them; other costs to plan for (advocate's fee, deed drafting, transferring the property record). **Advocate / bank / CA**.
On screen: no rates, amounts, percentages, cess or surcharge figures, section numbers, portal names, banks, logos or real maps. All documents are marked "SAMPLE · NOT A REAL DOCUMENT". Blocks and tags carry only a blank ₹ line. The payment board says "official website · generic" and "sample screen · not a real portal". The block heights and the small sale / gift / lease height nudge are illustrative only.

## Shorts (2 cut points, 9:16 reframe)
- **Y50-A "Registration charges explained"**: 0:27–0:54 (stamp duty: biggest part, rate on value, varies by document, check current rates) + 1:07–1:18 (smaller charges, ask for the full list) ≈ 38 s.
- **Y50-B "Registration surprise to avoid"**: 2:19–2:29 (add charges on top of the price, loan often doesn't cover them) + 1:22–1:43 (charges follow the higher of guidance value or deed price; a lower price doesn't always mean lower charges) ≈ 31 s.

## Render (PC, RTX): 4 chunks of 44.1 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y50/full.html --from 0 --to 44.1 --frames y50f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y50/full.html --from 44.1 --to 88.2 --frames y50f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y50/full.html --from 88.2 --to 132.3 --frames y50f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y50/full.html --from 132.3 --to 176.4 --frames y50f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y50/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y50_full_v1.mp4`
