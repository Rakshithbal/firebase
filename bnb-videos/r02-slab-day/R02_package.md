# R02 · "Slab day: check three things before the payment": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Check Before You Pay |
| Format | Instagram reel, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz 192 kbps |
| Title | Slab day: check three things before the payment |
| Style | Style 10 "instruction manual + teardown" (as R09): cream manual page with numbered panels, camera zooms into panels, flat pictogram crossfades into a 3D exploded slab (three.js), ink leaders + white plates, one orange (#EF4B06) idea per scene, one slam |
| Duration | 27.60 s (VO 0.40 to 24.76 s, logo end card 25.11 to 27.60 s) |
| Voice | Kokoro **am_michael**, speed 1.0; `audio_michael/narration.wav` placed from t = 0 (0.40 s lead-in baked in); word timings `timing_michael.json` (estimated from word length per line, line starts/ends from the TTS clips) |
| Master | `out/R02_slab_day_michael.mp4`: -13.9 LUFS integrated, -1.8 dBTP true peak (measured on the MP4 with ebur128) |
| Music / SFX | Original, synthesized in `audio/make_audio.py` (no samples) |
| Status | **Blocked until the reviewer checklist (section 6) is signed by an engineer.** |

## 1. Script (locked, `lines.json`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.94 | Once this concrete goes in, you're blind. *(hook, approved)* |
| L02 | 3.29 | 6.53 | So check three things before you release the slab payment. |
| L03 | 6.93 | 11.01 | One. Steel checked by your engineer, before the concrete goes in. **[VERIFY]** |
| L04 | 11.46 | 14.90 | Two. Shuttering firm, level and supported, with no gaps. **[VERIFY]** |
| L05 | 15.20 | 20.22 | Three. Ask which concrete grade the drawing needs, and how it's being checked today. **[VERIFY]** |
| L06 | 20.72 | 22.91 | And agree who will cure the slab, and how. **[VERIFY]** |
| L07 | 23.26 | 24.76 | Save this for slab day. |

## 2. Beat table

| Time (s) | Line | Camera | On screen | Orange idea | Sound |
|---|---|---|---|---|---|
| 0.00 to 2.55 | L01 | Full-frame 3D, slow push over the slab bay | Frame 0: steel mesh on cover blocks over the plywood deck, concrete already pouring in from the back (falling stream). The concrete front advances toward camera covering the steel; the frame darkens behind the front. White card **AFTER THIS, YOU'RE BLIND.** readable from frame 0 | BLIND. | Pour rumble (slosh + grit) + rising low drone |
| **2.55** | L01 | 5-frame shake | **The single slam:** last steel covered, whole frame drops dark, card punches | — | Sub boom + body hit; rumble cut |
| 2.99 to 3.41 | L01→L02 | Hook dissolves into the manual page | | | Whoosh, paper |
| 3.29 to 6.53 | L02 | Page pulls back to full | Kicker CHECK BEFORE YOU PAY, headline **SLAB DAY · 3 CHECKS**, panels 1 STEEL, 2 SHUTTERING, 3 GRADE ink in on "check", "three", "things"; a dashed "+ CURING" cell stays faint | Title rule | Ticks |
| 6.43 to 7.08 | L03 | Zoom into panel 1 | | | Whoosh |
| 7.08 to 11.01 | L03 | Panel 1 | Pictogram crossfades to 3D slab; layers lift apart on "Steel" (7.19): plates *Steel*, *Cover blocks*, *Shuttering*; orange **CHECKED BY YOUR ENGINEER** tag on "engineer" (8.63); layers fold back on "before" (9.19) and a translucent *Concrete* layer settles over them on "concrete" (9.91); blue tick | Engineer tag | Pops, fold thud, settle thud |
| 11.06 to 11.71 | L04 | Pan to panel 2 | | | Whoosh |
| 11.71 to 14.90 | L04 | Panel 2 | Side elevation of the shuttering: props ink in + **FIRM** on "firm" (12.42); spirit level + dashed blue level line + **LEVEL** on "level" (12.75); blue lift arrows + **SUPPORTED** on "supported" (13.41); plywood plates slide shut on "no" (14.36), orange **NO GAPS** on "gaps" (14.57); blue tick | NO GAPS | Prop clunks, level chime, slide + click |
| 14.80 to 15.45 | L05 | Pan to panel 3 | | | Whoosh |
| 15.45 to 20.22 | L05 | Panel 3 | Drawing sheet (slab plan) inks on "Ask"; title block **GRADE: ?** with orange "?" on "grade" (16.74), "— ask" on "drawing" (17.37). No grade is printed anywhere. A sample cube slides in with a **SAMPLE** tag on "checked" (19.36), blue tick on "today" (19.85) | "?" | Paper, pen, slide + thud, tick |
| 20.27 to 20.92 | L06 | Pan to the "+ CURING" cell | | | Whoosh |
| 20.92 to 22.91 | L06 | Cell 4 | **WHO CURES?** with orange underline on "who" (21.25); water can tilts and pours on "cure" (21.73), water spreads over the slab strip, a number-free calendar fills with water marks; **HOW?** on "how" (22.69); blue tick | WHO CURES? underline | Water drops |
| 22.71 to 23.26 | L07 | Back to the full page (all four ticked) | | | Whoosh |
| 23.26 to 25.11 | L07 | Page dims, card rises | BEFORE THE SLAB PAYMENT · **Save this for slab day.** Orange bookmark pops on "Save"; ✓ Steel ✓ Shuttering ✓ Grade ✓ Curing; "Your engineer has the final word." | Bookmark | Paper, bookmark, resolve chord |
| 25.11 to 27.60 | — | End card | Full BNB logo (orange) on cream, SLAB DAY · 3 CHECKS | | Shimmer, music fades |

Throughout: BNB mark top right (x 900 to 992, y 156 to 198) until the end card; word-synced caption box (Inter 600 44 px, white box y 1428 to 1514), unspoken words muted, key word per line in orange (blind, payment, engineer, gaps, ask, who, save); figure content inside y 230 to 1340 when holding. No numbers other than the manual's panel numbers 1–3 and "3 CHECKS"; no grades, prices, percentages, curing days, faces, or other logos.

## 3. Cover frame

| # | Frame | Cover text (overlay if needed, max 6 words) |
|---|---|---|
| **1, PICK** | ≈1.3 s: half-poured slab, steel still visible in front, darkness behind, AFTER THIS, YOU'RE BLIND. card | (card already reads as the cover) |
| 2 | ≈8.9 s: 3D exploded slab with CHECKED BY YOUR ENGINEER | CHECK THIS BEFORE THE POUR |

## 4. Captions, alt text

- Paste-ready Instagram + Facebook captions: `R02_caption.txt` (20 hashtags on Instagram, 4 on Facebook; education-only line in both).
- **Alt text:** "Animated instruction-manual reel. Concrete pours over slab steel and the screen goes dark: 'After this, you're blind.' A manual page titled 'Slab day · 3 checks' opens. Panel 1: a 3D slab separates into shuttering, cover blocks and steel, tagged 'checked by your engineer', then concrete settles over it. Panel 2: shuttering on props with labels firm, level, supported and no gaps. Panel 3: a drawing sheet with 'Grade: ? — ask' and a concrete sample cube with a tick. Then a watering can, a calendar and 'Who cures? How?'. Ends with 'Save this for slab day' and the BuyNBuild logo."
- **Comment reply template** ("which grade should I use?" / "how many days of curing?"): "That depends on your design, so your structural engineer and your drawing are the right place to get it. Ask before slab day." Never answer with a grade, number of days, cost or code in comments.

## 5. Files and rebuild

- `index.html`: all scenes, pure `renderAt(t)`, beats keyed to words with `W(line, word)`; one three.js slab model rendered in two views (full-frame hook, panel-1 teardown); reuses three.js and fonts from `../style-samples/10-manual-teardown/` and logos from `../brand/` (served over HTTP from the repo root).
- `render.mjs`: Playwright frame capture (SwiftShader GL), JPEG q93 frames.
- `audio/make_audio.py`: original pour rumble + slam + music bed (felt piano + pad, D major, ~90 BPM, enters with the manual page) + SFX + master; uses `style-samples/tools/synth_audio_lib.py` (needs numpy, scipy, soundfile: `/root/lemo-opuscar/.venv/bin/python`).
- `build.sh`: full rebuild (mix, two-pass loudnorm to -14 LUFS / -1.5 dBTP, 4 parallel render chunks on port 8782, encode, verify, contact sheet, delete frames).
- Stills: `python3 -m http.server 8782 --bind 127.0.0.1` from the repo root, then `node render.mjs --stills 1.3,8.9,14.8 --out stills`.

## 6. Reviewer checklist (engineer sign-off required before publishing)

- [ ] **[VERIFY] Steel:** "Steel checked by your engineer, before the concrete goes in" is the right ask for homeowners (L03), and the teardown order shown (plywood shuttering on props, cover blocks, steel mesh on top) is a fair simplified picture of a slab before the pour. The film deliberately gives no bar sizes or spacing (R17 covers steel in depth).
- [ ] **[VERIFY] Shuttering:** "firm, level and supported, with no gaps" (L04) is a fair homeowner-level checklist; props, a level line and plates closing up are acceptable pictograms (no spacing or tolerance given).
- [ ] **[VERIFY] Grade testing / samples:** "Ask which concrete grade the drawing needs, and how it's being checked today" (L05) is accurate; showing a concrete sample cube as "how it's being checked" is acceptable. No grade is printed on screen ("GRADE: ? — ask").
- [ ] **[VERIFY] Curing responsibility:** "agree who will cure the slab, and how" (L06) is the right ask, and it is fine to show it as a fourth "+ CURING" cell after "three things". No number of curing days is shown or said.
- [ ] [VERIFY] Hook wording "Once this concrete goes in, you're blind" (approved by the user) does not overstate: problems under a cast slab can't be seen or easily inspected afterwards.
- [ ] [VERIFY] The education-only line ("General guidance only… Your engineer has the final word") is in both captions, and the on-screen line "Your engineer has the final word." is acceptable.
