# Y69 · Mother deed and sale deed red flags · package

Build: `kit3d/y69/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/deedchain69.js`: a sand plot with orange boundary pegs and rope at the front, a stone survey marker with a blank plate that splits in two, and, running back from the plot, the **title chain** — six blank SAMPLE deed cards standing on plinths (oldest at the far end) with FROM / TO name chips using placeholder names "Owner A…F" and "Seller", blank area / boundaries lines and a small plot sketch, joined by 3D chain links that click teal or hang broken in red; transfer-type badges on the plinths (key = sale, sprig = inheritance, split square = partition, ribbon = gift); a missing-link gap (empty plinth, red broken links, ghost question cards "heirs?", "partition?", "lost papers?", a faceless translucent ghost pawn "another claim?"); a name mismatch ("Owner E" vs "Ownr E.") bridged by an "explained on paper" card; a boundary mismatch (a plot sketch that grows a red strip and a translucent red strip beside the real pegs, a blank LAND RECORD card, the survey plate splitting with "why?" and a teal "change paper" card); a generic "SUB-REGISTRAR OFFICE" counter block (no logo, no people); an advocate check desk (lamp, file trays, stamp, no person) with a teal TITLE PAPERS folder, a magnifier, blank EC and land record cards, a sealed WRITTEN OPINION card and a TOKEN card that stays locked until the check). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 188.11 s (3:08)**, end card from 185.31 s (3:05). Audio: `kit3d/y69/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y69/review/`.
Review: **advocate (legal)**; sub-registrar office / revenue department for record checks. General information, not legal advice.

## Title options
1. Mother Deed and Sale Deed Red Flags: How to Read the Title Chain
2. What Is a Mother Deed? 3 Red Flags in the Title Chain Before You Buy
3. The Seller Has a Sale Deed. Is That Enough? Reading the Chain of Deeds

## Description
The seller has a sale deed in their name. But how did the property reach them, and who owned it before that? Every plot has a history of owners, linked by deeds: the title chain. This video explains what people usually mean by the sale deed, the mother deed and the parent documents, how to read the chain link by link (including gifts, family partitions and inheritance), and three red flags to look for: a missing link, a name mismatch and a boundary mismatch. It ends with what to hand your own advocate — every deed in the chain, the encumbrance certificate and the land record — and why you ask for their opinion in writing before any token.

General information only, not legal advice. All documents shown are blank samples with placeholder names; no fees, timelines, section numbers, survey numbers or real names are shown. Confirm with an advocate. For the encumbrance certificate see Y44; for the full buying checklist see Y57.

Chapters:
0:00 Opening
0:26 What a mother deed is
0:57 Reading the chain
1:28 Missing links
2:00 Name and boundary mismatches
2:34 The advocate check
2:58 Summary

#MotherDeed #SaleDeed #TitleChain #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What a mother deed is | 0:26 |
| 2 | Reading the chain | 0:57 |
| 3 | Missing links | 1:28 |
| 4 | Name and boundary mismatches | 2:00 |
| 5 | The advocate check | 2:34 |
| 6 | Summary + end card | 2:58 (end card 3:05) |

## [VERIFY] list
1. Definitions of "sale deed", "mother deed" and "parent documents" as used in Karnataka (the video says "usually" / "sometimes" and "the terms can vary"); that sale deeds are usually registered at the sub-registrar office — **advocate**.
2. How a title chain is read (receiver in one deed = giver in the next, oldest first, up to the seller); that transfers by gift, partition and inheritance each have their own paper; how far back the chain should be checked (no number of years is stated) — **advocate**.
3. That gaps from undocumented inheritance ("nothing shows who the heirs were"), an unwritten family partition or lost deeds can leave claims open; that a gap isn't always fraud; how gaps are usually closed; the opening line that a missing or ill-fitting link means "your ownership can be questioned later" — **advocate**.
4. Name mismatches (spelling, missing initial, name changed after marriage) as a red flag and how they are usually explained on paper; boundary mismatches (area, survey number, neighbours) between deeds, the land record and the plot on the ground; the papers that record a survey number change or sub-division — **advocate / revenue department**.
5. Advice to collect every deed in the chain, the encumbrance certificate and the land record; what an advocate's title check usually covers (checking deeds against official records, tracing names and numbers); asking for a written opinion before any token; close wording "confirm with an advocate" — **advocate**.
On screen: no fees, years to check, timelines, section numbers, survey numbers, real portal / office / person names, logos, faces or real maps. All documents are blank and marked "SAMPLE · NOT A REAL DOCUMENT"; owner names are placeholders ("Owner A…F", "Seller"); the office is a generic "SUB-REGISTRAR OFFICE" block, the advocate desk has no person and the "another claim?" pawn is a faceless translucent chess-pawn shape.

## Shorts (2 cut points, 9:16 reframe)
- **Y69-A "Mother deed in 40 seconds"**: 0:26–0:56 (chapter 1: sale deed → registered at the sub-registrar office → the mother deed is usually the earlier document → parent documents → terms vary, ask your advocate) + 2:34–2:41 (ask for every deed in the chain, not just the latest one) ≈ 37 s.
- **Y69-B "3 red flags in the title chain"**: 1:28–1:36 (red flag 1: a missing link) + 2:00–2:13 (red flag 2: a name mismatch, explained on paper) + 2:13–2:26 (red flag 3: a boundary mismatch) + 2:58–3:05 (check every link, confirm with an advocate) ≈ 41 s.

## Render (PC, RTX) — 4 chunks of ~47.0 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y69/full.html --from 0 --to 47.03 --frames y69f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y69/full.html --from 47.03 --to 94.06 --frames y69f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y69/full.html --from 94.06 --to 141.08 --frames y69f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y69/full.html --from 141.08 --to 188.11 --frames y69f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y69/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y69_full_v1.mp4`
