# M01 drafts: cuts and shorts from parts 1–5

Built 2026-12-29/30 with `assemble.py cuts --draft` and `assemble.py shorts --draft`, CPU only (`M01_THREADS=4`,
libx264 veryfast CRF 17 for cuts and CRF 18 for shorts). **These are drafts.** The picture comes from the table renders
(`M01_partN_table.mp4`) with no Blender openers or segment shots, and the audio is the mastered `audio_final.m4a` of
each part (see "Script fix" below). Once `final\M01_partN.mp4` exists, run `cuts` / `shorts` **without** `--draft`.
Each output stores a signature of its inputs, so these drafts get rebuilt from the finals then.

## What was built

### Cuts: 8 of 15, in `final\cuts\`

Each cut has a 2.5 s BNB intro card, the segment pieces and a 5 s outro card, plus `M01_cNN_description.txt`
(title, description and chapter times).

| cut | parts | length | publish (plan) | title |
|---|---|---|---|---|
| c01 | 1 | 5:36.6 | no | Plot to keys in one view, then choosing and sizing your plot |
| c02 | 1+2 | 5:37.1 | yes | Land papers in Karnataka: title deeds, khata and the encumbrance check |
| c03 | 2 | 5:48.0 | no | Land use and conversion, soil test and survey, and how to think about budget |
| c04 | 2+3 | 5:36.2 | no | Home loan stages, who does what on your team, and room layout basics |
| c05 | 3 | 5:49.1 | yes | Drawings, plan approval and the checklist before you break ground |
| c06 | 4 | 5:32.8 | yes | Choosing a contract, comparing quotes and setting a payment schedule |
| c07 | 4+5 | 5:19.5 | no | Materials, site setup and monsoon timing, then excavation and footings |
| c08 | 5 | 5:31.5 | yes | Steel, concrete and the plinth: what to check before it is covered |

The cuts run 5:20–5:50, not a full 6 minutes. Each one is three whole segments, as the plan cuts them. The files are big
(1.8–2.4 GB each, about 15 GB for all 8) because CRF 17 is applied to the grainy table picture. Before uploading a
draft, re-encode it at a higher CRF, or wait for the finals.

### Shorts: 61 of 113, in `final\shorts\`

sh001_S01 … sh061_S25 (segments S01–S25), 1080×1920, 31.0–51.5 s each (44 min in total, 963 MB). Layout: the 16:9
frame with its caption bar cropped off, on a blurred background, with the station tag and hook at the top and
word-by-word captions (current word in orange) at y≈1480. The old test file `sh003_S02.mp4` was rebuilt with the
others.

## Quality check

Run with `assemble.py check 5`. The outputs section lists every cut and short.

- **Durations / frames:** every file matches its plan length. Video and audio lengths agree within 1 ms on every file.
- **Loudness:** every cut and short measures −13.6 to −14.1 LUFS integrated, which meets the −14 target.
- **True peak:** all shorts and 6 cuts are at or below −1.3 dBTP. **c03 measures +0.3 dBTP and c05 −0.0 dBTP.** The
  peak comes from one transient each (c03 at about 57.7 s, c05 at about 188.8 s) after the AAC re-encode; the source
  `audio_final` of parts 2 and 3 measures −1.8 dBTP. This is not an upload blocker for drafts. For the finals,
  consider a −1.5 dBTP limiter on the cut and short audio. Not changed here.
- **A/V sync:** each output was cross-correlated against `audio_final` at its expected position. Shorts sh001, sh034
  and sh058 are within +4/+16/+10 ms, c01 is at 0 ms and the last piece of c07 is at −25 ms. Every offset is inside
  one frame (33 ms) and comes from rounding cut points to whole frames. Audio and picture are cut on the same frame,
  so they are in sync by construction.
- **Frames looked at:** cuts c01 (intro card and mid), c02 mid, c07 mid; shorts sh001, sh002, sh014, sh034, sh058,
  and sh061 at its widest caption. The colours are right (navy #0E2440, orange #EF4B06; part 1's BT.601 source looks
  the same as parts 2–5), the BNB logo is intact and nothing is badly cropped. Short captions are readable and inside
  the safe area: the widest group ("honeycombed patches.") spans about x 180–900 of 1080, clear of the right-hand
  action rail. The hook and tag sit at y 170–520, clear of the top UI. Long hooks wrap to 3–4 lines and still end
  above the picture at y 700.

## Waiting on parts 6–9 (renders running)

- **Cuts c09–c15 (7):** c09 needs parts 5+6, c10 part 6, c11 part 7, c12 parts 7+8, c13 part 8, c14 parts 8+9 and
  c15 part 9.
- **Shorts sh062_S26 … sh113_S45 (52):** 15 from part 6, 13 from part 7, 11 from part 8 and 13 from part 9. This
  includes the [VERIFY] shorts sh075, sh076 and sh077.
- Command once a table render lands, one cut per call:
  `M01_THREADS=4 python M01\assemble.py cuts --draft --only c09`. Each cut takes 6–8 min at 4 threads, close to the
  10-min tool limit, so run only one per call. Shorts: `shorts --draft --only <ids>`, about 15–20 per call with
  `M01_BUDGET=470`.

## Titles and hooks to review before publishing

**[VERIFY]**
- `sh002_S01` "Plot to keys in 30 seconds": the short is **43.6 s**, so the claim is wrong as it stands. Retitle it
  (e.g. "Plot to keys in under a minute [VERIFY]") or drop the number.
- In parts 6–9, not built yet: `sh075_S30` "The 14-line structure checklist…", `sh076_S30` "Excavation and footings
  matched to the drawing." and `sh077_S31` "Walk each room in your head and mark every socket with chalk…". Each
  needs its number or claim checked.
- Cuts: no cut title contains a number or [VERIFY].

**Myth hooks shown on screen as plain statements.** The narration debunks each one, but someone scrolling sees the
myth as the headline in the first second. Suggest prefixing "Myth:" in the plan's `hook` and `title`, then rerunning
`shorts --draft --only <ids>`:
- `sh004_S02` "Any road in front is fine"
- `sh040_S16` "A labour contract is always cheaper"
- `sh056_S23` "River sand is always better than M-sand"
- `sh058_S24` "Damp walls can be fixed with good paint later"

**Plan text glitch:** the `sh033_S13` description has ". ." (empty beat description). Fix it in `SHORTS_PLAN.json`.

**Disclaimers:** every built short in a legal segment (S04–S07, S14, S18) has "Confirm with an advocate." in its
description, and every one in a structural segment (S08, S13, S21–S25) has "Confirm with your engineer." Cut
descriptions carry the same lines. The legal/structural segment lists are `LEGAL` / `STRUCT` in `assemble.py`, so
review them if a segment is missing a line it should have.

## Script fix (assemble.py; backup: `M01\assemble.py.bak_drafts`)

1. **Drafts used the table render's embedded audio track instead of the mastered `audio_final.m4a`.** The notes and
   the part builds use `audio_final` when present, but `build_cut()` and `cmd_shorts()` in `--draft` mode mapped
   `[N:a]` from the table mp4. Both now add `audio_final.m4a` (via `audio_source()`) as a separate input, seeked to
   the same frame-exact start and length as the picture, and its file signature is stored so a new master triggers a
   rebuild. Non-draft builds are unchanged: they take audio from the final part, which already carries
   `audio_final`.

No other code was changed. Threads were limited with the `M01_THREADS=4` env var, not by editing the script; its
default is still 6.

## Spot-check frames

`final\_work\spot\*.jpg`: c01_intro, c01_mid, c01_outro, c02_mid, c07_mid, sh001_mid, sh002_mid, sh014_mid,
sh034_mid, sh058_mid and sh061_widecap.
