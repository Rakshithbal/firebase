# R18 · "Plywood vs block board: it's what's inside": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz 192 kbps |
| Title | Plywood vs block board: it's what's inside |
| Style | Style 10 "instruction manual + teardown" (as R02/R07/R09): 3D hook (three.js, orthographic), cream manual pages with numbered panels, 3D boards that come apart, ink leaders + white plates, one orange (#EF4B06) idea per scene, one slam |
| Duration | 36.00 s (VO 0.40 to 33.18 s, logo end card from 33.53 s) |
| Voice | Kokoro **am_michael**, speed 1.0; `audio_michael/narration.wav` placed from t = 0 (0.40 s lead-in baked in); word timings `timing_michael.json` (estimated from word length per line; line starts/ends from the TTS clips) |
| Master | `out/R18_plywood_blockboard_michael.mp4`: -14.0 LUFS integrated, -1.7 dBTP true peak (ebur128 on the MP4), 4.2 MB |
| Music / SFX | Original, synthesized in `audio/make_audio.py` (no samples) |
| Status | **Blocked until the reviewer checklist (section 6) is signed by an engineer or an experienced carpenter.** |

## 1. Script (locked, `lines.json`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.42 | Wardrobe door sagging? Look at what's inside it. *(hook, approved)* **[VERIFY]** |
| L02 | 3.77 | 8.64 | Plywood and block board can look the same from outside. The core is different. |
| L03 | 9.04 | 14.40 | Plywood is thin layers glued crosswise, so it holds screws well and resists bending. **[VERIFY]** |
| L04 | 14.85 | 21.17 | Block board has a core of wooden strips. It's lighter, and often used for long shelves and doors. **[VERIFY]** |
| L05 | 21.47 | 26.03 | For kitchens and bathrooms, ask which grade is meant for damp areas. **[VERIFY]** |
| L06 | 26.53 | 30.61 | Ask your carpenter what board goes where, and get it written in the quote. |
| L07 | 30.96 | 33.18 | Save this before your carpenter starts. |

## 2. Beat table

| Time (s) | Line | On screen | Orange idea | Sound |
|---|---|---|---|---|
| 0.00 to 2.76 | L01 | Frame 0: iso wardrobe (laminated carcass, two shutters). The right shutter already droops at its free edge; a dashed ink level line along the top of the left shutter shows the drop, with a small down arrow; **SAGGING** plate on "sagging" (1.31). White card **IT'S WHAT'S INSIDE.** readable from frame 0 | INSIDE. | Wood/hinge creaks as the door sags, low rising drone |
| **2.76** | L01 | **The single slam** on "inside": card punches, orange underline sweeps under INSIDE., 5-frame shake. The shutter comes apart as an exploded teardown: front laminate swings aside, core exposed, back laminate behind; **THE CORE** plate (3.0) | — | Sub boom + body hit + wood split |
| 3.42 to 3.92 | → L02 | Hook fades to paper, then the compare page fades in (no overlap) | | Whoosh, paper |
| 3.92 to 8.61 | L02 | Kicker HONEST COMPARE, **PLYWOOD vs BLOCK BOARD** (inks on "Plywood", "block"). Two identical laminated boards side by side, plates **PLYWOOD** / **BLOCK BOARD**. "=" between them on "same" (6.12). On "core" (7.51) their front and side edge bands peel down and the top laminate lifts: plywood shows stacked layers, block board a row of wooden strips. On "different" (8.03) the "=" is struck through in orange, orange **DIFFERENT CORE** | ≠ / DIFFERENT CORE | Pops, tick, laminate peels, pen |
| 8.61 to 14.61 | L03 | Panel **1 · PLYWOOD** (3D). On "thin layers" five veneers lift apart in a staircase; on "crosswise" (10.91) ink grain arrows appear on each veneer, alternating 90°; orange tag **LAYERS CROSSWISE**. Layers close; on "screws" (12.34) a screw drives in, tag **HOLDS SCREWS**; on "resists" the board sits on two supports with a load arrow and stays straight, tag **RESISTS BENDING** (13.89) | LAYERS CROSSWISE | Veneer clacks, swishes, screw drive, knock |
| 14.61 to 21.07 | L04 | Panel **2 · BLOCK BOARD** (3D). On "core" (16.08) the face veneers part (plate **FACE VENEER**), on "wooden strips" the strips spread apart; orange tag **WOODEN STRIP CORE** (17.09). Board closes and floats up a little with an ink up arrow, tag **LIGHTER** (17.83); tag **LONG SHELVES · DOORS** (19.64) with a small wardrobe icon (long shelf + door) | WOODEN STRIP CORE | Whoosh, strip knocks, lens, ticks |
| 21.07 to 26.08 | L05 | Dashed panel **3 · DAMP AREAS**: line-art kitchen sink cabinet (on "kitchens") and bathroom vanity (on "bathrooms") with falling water drops. Orange plate **ASK: WHICH GRADE FOR DAMP AREAS?** pops on "ask" (23.28); white underline sweeps on "damp areas". No grade names or numbers | ASK plate | Drips, pop, pen |
| 26.08 to 30.73 | L06 | Opaque white card: THE QUOTE · **Ask what board goes where.** A quote sheet (WARDROBE & KITCHEN) with **Shutters: ____ board** and **Shelves: ____ board**; on "written" (29.43) blue pen handwriting fills both blanks (illegible scribble: no board is recommended); orange **IN THE QUOTE** plate on "quote" (30.27). No prices | IN THE QUOTE | Paper, pen writing ×2, soft stamp |
| 30.73 to 33.53 | L07 | Card content swaps (out, then in): BEFORE YOUR CARPENTER STARTS · **Save this.** Orange bookmark pops on "Save" (30.96); ✓ Know the core · ✓ Ask about damp areas · ✓ Get it in the quote; small line "Your engineer or carpenter can advise on site." | Bookmark | Paper, bookmark, resolve chord |
| 33.53 to 36.00 | — | Card fades to plain cream, then the BNB logo (with its own BUILDING BETTER FUTURES line) fades in alone; no mark, no caption | | Shimmer, music fades |

Throughout: BNB mark top right (x 900 to 992, y 156 to 198) until the end card; word-synced caption box (Inter 600 44 px, white box y 1428 to 1514), unspoken words muted, one key word per line in orange (inside, core, crosswise, strips, damp, written, save). Figure content inside y 270 to 1330; every scene fades fully out before the next fades in, so held frames show only the current scene. No numbers other than the manual's panel numbers 1–3; no thicknesses, grades/codes, prices, brands, faces or hands.

## 3. Cover frame

| # | Frame | Cover text (overlay if needed, max 6 words) |
|---|---|---|
| **1, PICK** | ≈3.4 s: wardrobe with the shutter split open, core exposed, IT'S WHAT'S INSIDE. card | (card already reads as the cover) |
| 2 | ≈8.3 s: the two peeled boards, orange ≠ and DIFFERENT CORE | PLYWOOD vs BLOCK BOARD |
| 3 | ≈10.9 s: plywood veneers fanned out with grain arrows | WHAT'S INSIDE YOUR WARDROBE? |

## 4. Captions, alt text

- Paste-ready Instagram + Facebook captions: `R18_caption.txt` (20 hashtags on Instagram, 4 on Facebook; education-only line in both).
- **Alt text:** "Animated instruction-manual reel. A wardrobe's right door sags at its free edge: 'It's what's inside.' The door splits open to show its core. Two identical laminated boards, plywood and block board, peel at the edges: plywood has stacked layers, block board a row of wooden strips, 'Different core'. Panel 1: plywood veneers lift apart with grain arrows crossing each other; a screw goes in; the board rests on two supports without bending. Panel 2: block board's face veneers part to show wooden strips; it is lighter and used for long shelves and doors. Panel 3: a kitchen cabinet and a bathroom vanity with water drops: 'Ask: which grade for damp areas?' A quote sheet with 'Shutters: ___ board' and 'Shelves: ___ board' gets filled in. 'Save this' before your carpenter starts. Ends with the BuyNBuild logo."
- **Comment reply template** ("which is better?" / "which grade for the kitchen?" / "what thickness?" / "which brand?" / "how much per sheet?"): "It depends on where the board goes and how it will be used, so your carpenter or engineer is the right person to advise for your home. Ask what board goes where, which grade is meant for damp areas, and get it written in the quote." Never answer with a grade code, thickness, brand or price in comments.

## 5. Files and rebuild

- `index.html`: all scenes, pure `renderAt(t)`, beats keyed to words with `W(line, word)`; two three.js scenes (wardrobe hook; boards for compare / plywood / block board), orthographic cameras; reuses three.js and fonts from `../style-samples/10-manual-teardown/` and logos from `../brand/` (served over HTTP from the repo root).
- `render.mjs`: Playwright frame capture (SwiftShader GL), JPEG q93 frames.
- `audio/make_audio.py`: original creaks + slam + wood split + music bed (felt piano + pad, D major, ~96 BPM, enters with the compare page) + SFX (laminate peel, veneer clacks, screw drive, strip knocks, drips, pen, paper, bookmark) + master; uses `style-samples/tools/synth_audio_lib.py` (numpy, scipy, soundfile: `/root/lemo-opuscar/.venv/bin/python`).
- `build.sh`: full rebuild (mix, two-pass loudnorm to -14 LUFS / -1.8 dBTP target, 4 parallel render chunks on port 8788, encode, verify, contact sheet, delete frames).
- `timing_michael.json`: gained `video_total: 36.0` (voice end 33.18 s + end card); nothing else changed.
- Stills: `python3 -m http.server 8788 --bind 127.0.0.1` from the repo root, then `node render.mjs --stills 3.4,8.3,10.9 --out stills`.

## 6. Reviewer checklist (engineer / experienced carpenter sign-off required before publishing)

- [ ] **[VERIFY] Sagging cause wording:** the hook "Wardrobe door sagging? Look at what's inside it." links a sagging shutter to the board's core. Confirm this is fair as a prompt to look, and that the film does not imply the core is the only cause (hinges, hinge count/fixing, door size and weight, and fitting also matter). The hook deliberately shows a neutral "THE CORE" and never says which board sags; confirm no viewer could read it as "block board sags" or "plywood sags".
- [ ] **[VERIFY] Plywood:** "thin layers glued crosswise, so it holds screws well and resists bending" (L03) is accurate at homeowner level; the five-veneer teardown with alternating 90° grain arrows is a fair simplified picture (real sheets have more and thinner plies; no count or thickness is shown).
- [ ] **[VERIFY] Block board:** "a core of wooden strips … lighter, and often used for long shelves and doors" (L04) is accurate and suitably hedged ("often"); the teardown (face veneers over side-by-side strips running the length of the board) is a fair simplified picture. Confirm "lighter" is a fair general comparison with plywood of the same thickness.
- [ ] **[VERIFY] Damp-area advice:** "For kitchens and bathrooms, ask which grade is meant for damp areas" (L05) is the right homeowner-level advice; it names no grade (no BWR/BWP/MR/IS codes) and does not suggest either board is waterproof.
- [ ] [VERIFY] The quote sheet ("Shutters: ___ board", "Shelves: ___ board") is filled with illegible handwriting on purpose, so the film recommends no specific board for either use. Confirm that is acceptable, and that "get it written in the quote" is sound advice.
- [ ] [VERIFY] The compare scene shows the two boards identical under laminate and edge banding; the peeled edges (plywood stripes vs block board strip ends) are the right visual cue a homeowner could check on an exposed edge.
- [ ] [VERIFY] The education-only line ("General guidance only, for education. Your engineer or carpenter can advise on what suits your home.") is in both captions, and the on-screen line "Your engineer or carpenter can advise on site." is acceptable.
