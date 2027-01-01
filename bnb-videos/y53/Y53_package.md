# Y53 · Contractor-hiring mistakes to avoid · package

Build: `kit3d/y53/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/contractor53.js`: a half-built cream house on the lifted tile, a dotted site-visit path to two small finished houses and a running site (bags on a raised platform under a cover, a drawing in a sleeve, a helmet), a detail sample with teal rings (corner · tile joints · bathroom slope), a phone-style photo card that flips to a blank back, question cards, three contractor cards with the same rows; an "everything included" card that cracks open, a two-face contract-type block, a written-scope board on an easel, an unrolling drawing, included / not-included card, six items, a dates card; a stepped payment ladder with lamps and tokens, a blank coin-stack advance that slides off in red, an "[agree with your engineer]" tag, receipts; pipes hidden by a rising wall, four hold points with amber→teal lamps and an inspection torch, a clipboard, site diary and dated photo; speech cards, a change-order card between two signature pads, a sample turntable with an "approved" tag, a dashed delay card; a checklist board). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 304.88 s (5:05)**, end card from 302.08 s (5:02). Audio: `kit3d/y53/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y53/review/`.
Review: **engineer** (site visits, contract types, scope, stages, check points); **advocate** (agreement, advance, delays / stopping).

## Title options
1. 5 Contractor-Hiring Mistakes to Avoid Before You Build a House
2. Hiring a Building Contractor? Avoid These 5 Mistakes (Before the First Brick)
3. Choosing a Contractor: Site Visits, Written Scope, Stage Payments, Inspections, Change Rules

## Description
Many building problems start before the first brick — the day you pick a contractor. This video walks through five contractor-hiring mistakes and what to do instead: see their finished and running sites, write the scope down (and know the type of contract), keep the advance sensible and pay by checked stages, get the work inspected by your own engineer, and agree a simple rule for changes before you sign.

General information only. No amounts, advance sizes, percentages, rates, timelines or contract clauses are shown. Choose the contract type and the check points with your engineer; have an advocate read the agreement — including the advance and what happens if work is delayed or stops — before you sign.
Budget mistakes during construction (tracking money during the build): see our Y42 video. More: buynbuild.blog/wiki/labour-vs-turnkey-contract/

Chapters:
0:00 Opening
0:26 Site visits
1:15 Written scope
2:11 Payments
3:00 Inspections
3:50 Changes
4:42 Summary

#HouseConstruction #Contractor #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Site visits | 0:26 |
| 2 | Written scope | 1:15 |
| 3 | Payments | 2:11 |
| 4 | Inspections | 3:00 |
| 5 | Changes | 3:50 |
| 6 | Summary + end card | 4:42 (end card 5:02) |

## [VERIFY] list
1. Labour-only vs material-and-labour (turnkey) contracts and their trade-offs in control, effort and risk (on screen only as the two faces of the block + "choose with your engineer") — **engineer**.
2. What a written scope and agreement should contain (approved drawings, materials by type + spec, included / not included, start · finish, who handles approvals + connections) — **advocate** (with engineer for the technical items).
3. That a limited advance may be normal and how much is decided (shown only as "[agree with your engineer]" / "[with your engineer and your advocate]"); linking payments to finished + checked stages, not dates (stages on screen: foundation · plinth · walls · slab · finishing); agreement wording — **engineer / advocate**.
4. Key inspection points before work is covered (foundation pit · steel before the pour · pipes + wires before plastering · waterproofing before tiles) and that the owner's engineer should be independent of the contractor — **engineer**.
5. Structural changes need the engineer's approval and some may need fresh local-authority approval ("[confirm with your engineer / local authority]") — **engineer / local authority**.
6. What the agreement should say if work is delayed or stops (on screen only as "delay / stop: ask your advocate") — **advocate**.
No amounts, currency figures, advance sizes, payment-stage shares, rates, timelines or statistics appear anywhere; coins, tokens, scope rows, dates, the change order, diary and cards are blank.

## Shorts (2 cut points, 9:16 reframe)
- **Y53-A "Contractor mistake #1"**: 0:26–0:47 (hiring without seeing their work → two or three finished houses + one running site → the details) + 0:47–0:56 (three questions for the owners), trimmed to ≈ 35 s; hook "Would you hire a contractor whose work you've never seen?"
- **Y53-B "The advance mistake"**: 2:11–2:34 (a big advance up front → once most of the money is paid you lose your say → some advance may be normal, agree it with your engineer and advocate) + 2:34–2:44 (then pay by checked stages), ≈ 33 s; hook "'Give me a big amount now, to get started.'"

## Render (PC, RTX) — 4 chunks of ~76 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y53/full.html --from 0 --to 76.22 --frames y53f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y53/full.html --from 76.22 --to 152.44 --frames y53f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y53/full.html --from 152.44 --to 228.66 --frames y53f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y53/full.html --from 228.66 --to 304.88 --frames y53f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y53/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y53_full_v1.mp4`
