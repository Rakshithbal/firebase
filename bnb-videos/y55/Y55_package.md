# Y55 · Common property scams in Hubballi-Dharwad — and how to avoid them · package

Build: `kit3d/y55/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/scams55.js`: a sand plot with orange boundary pegs and rope in the centre, four red warning cases (fake papers · double sale · unconverted · pressure) that open one per chapter, floating SAMPLE document cards (sale deed + skewed photocopy twin with an edited field, agreements, EC, written declaration, conversion order, building plan / loan, token payment), faceless ghost pawns, "sub-registrar office" and "revenue department" counter blocks (no people) with teal dotted links, a magnifier, a mini EC rail with a ghost "unregistered agreement" block, a neighbour house with a speech-bubble icon, a farm diorama with pegs and a rough road, an approved-layout board on an easel, a "TODAY ONLY" clock with speech-bubble cards, a token card on a spring with a teal padlock, an own-advocate desk, a paper stack, a walking path around the pegs, a bank → registered owner's account pipe with a sealed "broker / cash" side pipe, a receipts folder and a "slow down" card). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 197.59 s (3:17)**, end card from 194.79 s (3:14). Audio: `kit3d/y55/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y55/review/`.
Review: **advocate (legal)**; sub-registrar office / revenue department for record checks. General information, not legal advice.

## Title options
1. Property Scams in Hubballi-Dharwad: 4 Common Patterns and How to Avoid Them
2. Buying a Plot in North Karnataka? Watch Out for These 4 Scam Patterns
3. Fake Papers, Double Sales, Unconverted Plots, Pressure: How to Protect Yourself

## Description
Buying a plot in Hubballi-Dharwad, or anywhere in North Karnataka? Most sellers are honest, but buyers do report a few common patterns of fraud: fake or altered documents, one plot sold twice, cheap plots on land that isn't converted, and pressure to pay fast. This video explains how each pattern usually works and the habit that stops it — originals and ID matching, official record checks by your own advocate, an encumbrance certificate plus a written declaration, the conversion order and approved layout plan, and never paying a token before the papers are checked.

General information only, not legal advice. No fees, timelines, section numbers, statistics or real cases are shown. Confirm everything with an advocate.

Chapters:
0:00 Opening
0:27 Fake or altered documents
0:59 Double sales
1:37 Unconverted plots
2:08 Pressure tactics
2:40 How to protect yourself
3:04 Summary

#PropertyScams #HubballiDharwad #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Fake or altered documents | 0:27 |
| 2 | Double sales | 0:59 |
| 3 | Unconverted plots | 1:37 |
| 4 | Pressure tactics | 2:08 |
| 5 | How to protect yourself | 2:40 |
| 6 | Summary + end card | 3:04 (end card 3:14) |

## [VERIFY] list
1. That fake documents, double sales, unconverted plots and pressure tactics are fair "common patterns buyers report" in the region, with no statistics or local cases implied; Hubballi-Dharwad used as a place name only — **advocate**.
2. Owner impersonation and altered documents (name, survey number, copied stamp) as a known risk; that records can be checked at the sub-registrar office and the revenue department; matching the seller's identity proof with the name on the deed — **advocate**.
3. How double sales usually happen (advance under an agreement then registration to another buyer; a hidden earlier sale); that an EC for a long enough period can show registered sales and loans but may not show unregistered agreements; value of a written declaration from the seller and talking to neighbours — **advocate**.
4. Risks of plots on unconverted land / unapproved layouts (difficulty getting a building plan approved or a loan); asking for the conversion order and the approved layout plan and checking the plot is on it — **advocate / local authority**.
5. Advice on token payments (none before the documents are checked); reading the agreement for what happens to the token if the deal falls through (refund / forfeiture); risks of part-cash payments — **advocate / CA**.
6. Protection advice and close wording: own advocate (not the seller's suggestion), full set of papers before money moves, site visit and boundary walk, paying only through the bank to the registered owner's account with a receipt every time, keeping copies — **advocate**.
On screen: no fees, timelines, numbers, section numbers, penalties, statistics, real portal / office / layout / developer / person names, logos, faces or real maps. All documents are blank and marked "SAMPLE · NOT A REAL DOCUMENT"; pawns are faceless ghost figures; offices are generic counter blocks with no people; the bank is a generic "BANK" block. The "see Y44" (EC) and "see Y36 · DC conversion" chips are small on-screen links only.

## Shorts (2 cut points, 9:16 reframe)
- **Y55-A "Property scam #1 in our region"**: 0:27–0:58 (fake or altered documents, owner impersonation; originals, ID match, official records checked by your own advocate) ≈ 31 s. Framed as a common pattern buyers report, not a statistic.
- **Y55-B "The token-money trap"**: 2:11–2:39 ("today only / pay a token now, papers later"; a genuine seller can usually wait; no token before the papers are checked; read what happens to the token if the deal falls through) ≈ 28 s.

## Render (PC, RTX) — 4 chunks of ~49 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y55/full.html --from 0 --to 49.4 --frames y55f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y55/full.html --from 49.4 --to 98.8 --frames y55f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y55/full.html --from 98.8 --to 148.19 --frames y55f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y55/full.html --from 148.19 --to 197.59 --frames y55f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y55/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y55_full_v1.mp4`
