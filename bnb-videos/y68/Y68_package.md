# Y68 · Before the final payment — the handover snag list · package

Build: `kit3d/y68/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/handover68.js`: a finished single-floor cream house on the lifted tile with a roof that lifts away into a cut-away or hinges open like a lid (its underside shows a ceiling damp spot); five rooms (living · kitchen · bedroom · bath · utility); a kit tray (notebook, pen, coin, small lamp, bucket, phone); a snag board on an easel by the gate whose rows appear with camera icons, get blank "who · by when" pairs and tick teal; a final-payment token under a glass cover; a tapping coin with teal / red ripple rings and an orange sticker; a chipped edge and an empty joint; a crack at the living-window corner, a damp patch below the bath wall, paint drips and a splash on glass; a bedroom door that scrapes a red arc, a key ring at the lock; a sliding window with grit, a cracked pane and a frame gap that a rain streak runs into and that seals teal; a cut-away overhead tank that fills, taps and streams, a basin drip, a bucket that tips on the bath floor (pools towards the door in red / runs to the drain in teal); terrace water to a rainwater outlet; ceiling lights, fans, sockets with a test lamp, a loose switch plate, a distribution board with blank label tags, doorbell · pump · geyser · outdoor light; a wiring-plan sheet; an "each snag" card with contractor and owner ticks; a document folder; red snag pins that turn teal). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 278.55 s (4:39)**, end card from 275.75 s (4:36). Audio: `kit3d/y68/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y68/review/`.
Review: **engineer** (hollow tiles, cracks, damp, doors and windows, water and drain tests, finishes); **licensed electrician** (earthing, safety switches, wiring plan); **advocate** (holdback and the after-move-in defect-fixing wording).

## Title options
1. Before the Final Payment: The Handover Snag List for Your New House
2. New House Handover Checklist: Tiles, Doors, Water, Switches (Check Before You Pay)
3. Don't Pay the Final Bill Yet — Walk Your House With a Snag List First

## Description
The house looks finished and the contractor wants the final payment. Stop for one day. This video walks a finished house room by room with a snag list: tap the tiles and look along the floor, check walls and paint in daylight, work every door and window (and look at the frame-to-wall joint from outside), test the water, the drains and the terrace with a bucket, switch on every light, fan and socket and check the distribution board — then turn the list into action and get every snag fixed and ticked before the final payment.

General information only. No crack widths, slopes, holdback amounts, percentages, defect periods or timelines are shown. Ask your engineer which cracks and damp patches need attention; keep your own electrical checks to switching things on and off and ask a licensed electrician to test the earthing and the safety switches; have an advocate check the holdback and after-move-in defect wording.
Choosing and contracting a builder (before the build): see our Y53 video. Budget and payments during the build: see our Y42 video.

Chapters:
0:00 Opening
0:34 Tiles, walls and paint
1:27 Doors and windows
2:04 Water and drains
2:50 Switches and power
3:30 Fixing it before you pay
4:20 Summary

#HouseConstruction #HomeHandover #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Tiles, walls and paint | 0:34 |
| 2 | Doors and windows | 1:27 |
| 3 | Water and drains | 2:04 |
| 4 | Switches and power | 2:50 |
| 5 | Fixing it before you pay | 3:30 |
| 6 | Summary + end card | 4:20 (end card 4:36) |

## [VERIFY] list
1. That a hollow sound when tapping can mean a gap under the tile (on screen: "hollow: may mean a gap underneath"); which wall cracks are common and which need attention (on screen only as "[ask your engineer]"); where damp usually shows (below bathrooms · under windows · top-floor ceiling) — **engineer**.
2. That gaps between window / door frames and walls can let rainwater in during the monsoon — **engineer**.
3. The bucket test on bathroom, balcony, utility and terrace floors (water should run to the drain, not pool or flow towards the door) and checking the ceilings below wet areas and the terrace for damp over the next few days — **engineer / plumber**.
4. Earthing and safety-switch testing before moving in, and asking for a wiring plan (on screen: "tested by your electrician"; owner checks limited to switching on and off) — **licensed electrician**.
5. Holding back part of the final payment until the snags are cleared and how that is written (on screen only as "many owners agree at the start: hold back a small part" and "[held until snags are fixed]"; no amount or share) — **advocate**.
6. The papers to collect at handover (approved plan · pipe and wire drawings · bills and warranties, all blank) and which defects are still fixed after moving in, and for how long (on screen: "ask your advocate to check the wording"; no period shown) — **advocate**.
No prices, amounts, crack widths, slopes, pressures, percentages, defect periods, timelines or statistics appear anywhere; the snag board only names the snag and the room, the token, label tags, documents and the who · by-when boxes are blank.

## Shorts (2 cut points, 9:16 reframe)
- **Y68-A "Tap your tiles before the final payment"**: 0:34–0:58 (tap each tile with a coin, corners and middle → solid vs hollow, red ripples, orange sticker → look along the floor) + 3:30–3:41 (go through the list with your contractor, who fixes it and by when), trimmed to ≈ 30 s; hook "Tap your new floor. Listen."
- **Y68-B "The bucket test on handover day"**: 2:18–2:49 (pour a bucket on the bath floor → pools towards the door in red / runs to the drain in teal → the terrace to the rainwater outlet → watch the ceiling below), ≈ 33 s; hook "One bucket of water can save a stained wall."

## Render (PC, RTX) — 4 chunks of ~70 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y68/full.html --from 0 --to 69.64 --frames y68f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y68/full.html --from 69.64 --to 139.28 --frames y68f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y68/full.html --from 139.28 --to 208.91 --frames y68f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y68/full.html --from 208.91 --to 278.55 --frames y68f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y68/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y68_full_v1.mp4`
