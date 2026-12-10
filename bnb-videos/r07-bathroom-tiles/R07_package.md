# R07 · "Bathroom tiles: one bucket before you pay": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz 192 kbps |
| Title | Bathroom tiles: one bucket before you pay |
| Style | Style 10 "instruction manual + teardown" (as R02/R09): 3D iso hook, cream manual page with numbered panels, camera zooms into panels, a 3D tile section that comes apart (three.js), ink leaders + white plates, one orange (#EF4B06) idea per scene, one slam |
| Duration | 31.20 s (VO 0.40 to 28.38 s, logo end card from 28.73 s) |
| Voice | Kokoro **am_michael**, speed 1.0; `audio_michael/narration.wav` placed from t = 0 (0.40 s lead-in baked in); word timings `timing_michael.json` (estimated from word length per line, line starts/ends from the TTS clips) |
| Master | `out/R07_bathroom_tiles_michael.mp4`: -14.0 LUFS integrated, -1.9 dBTP true peak, 4.8 MB (measured on the MP4 with ebur128) |
| Music / SFX | Original, synthesized in `audio/make_audio.py` (no samples) |
| Status | **Blocked until the reviewer checklist (section 6) is signed by an engineer.** |

## 1. Script (locked, `lines.json`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.52 | Pour one bucket of water before you pay the tiler. *(hook, approved)* |
| L02 | 3.87 | 8.02 | Watch where it goes. It should run to the drain, not sit in a puddle. **[VERIFY]** |
| L03 | 8.42 | 14.07 | Then tap the tiles gently. A hollow sound can mean the tile hasn't bonded underneath. **[VERIFY]** |
| L04 | 14.52 | 19.65 | And check the joints are filled and even, especially near the floor trap and corners. **[VERIFY]** |
| L05 | 19.95 | 23.36 | If something's off, ask how it'll be fixed, before you pay. |
| L06 | 23.86 | 26.47 | Your engineer can confirm what needs redoing. |
| L07 | 26.82 | 28.38 | Save this for tiling day. |

## 2. Beat table

| Time (s) | Line | Camera | On screen | Orange idea | Sound |
|---|---|---|---|---|---|
| 0.00 to 2.64 | L01 | Full-frame 3D, slow push | Frame 0: iso cut-away bathroom (tiled floor, two half-tiled walls, square floor trap). A bucket is already tipping; a stream of water lands on the tiles and runs across the floor toward the trap. White card **ONE BUCKET. THEN PAY.** readable from frame 0 | PAY. | Water pour (splash + glugs) + rising low drone |
| **2.64** | L01 | 5-frame shake | **The single slam** on "pay": card punches, orange underline sweeps under PAY.; the stream stops | — | Sub boom + body hit; pour cut |
| 3.57 to 4.37 | L01→L02 | Hook dissolves into the manual page | Kicker CHECK BEFORE YOU PAY, headline **TILING DAY · 3 CHECKS**, panels 1 WATER, 2 TAP, 3 JOINTS ink in on "Watch", "where"; a dashed "+ ASK" cell stays faint | Title rule | Whoosh, paper, ticks |
| 4.67 to 5.29 | L02 | Zoom into panel 1 | | | Whoosh |
| 5.29 to 8.12 | L02 | Panel 1 | Two small iso floors. Top: water runs from the back to the trap, blue flow chevrons on "run" (5.71), **TO THE DRAIN** + blue tick on "drain" (6.41). Bottom: on "not" (6.77) water spreads the other way and pools in a low corner; on "puddle" (7.61) the pool turns orange, orange **PUDDLE** tag + cross | PUDDLE | Trickle, drain gurgle, tick; plop + pop |
| 8.12 to 8.72 | L03 | Pan to panel 2 | | | Whoosh |
| 8.72 to 14.07 | L03 | Panel 2 (3D) | A 3 × 3 tile section on its bed over the slab. A coin taps four tiles (ink ripples) on "tap", "tiles", "gently"; then taps the centre tile: orange ripples, orange outline + **HOLLOW?** on "hollow" (10.36). Teardown on "bonded" (12.89): the hollow tile lifts away and shows the bed touching only round the edges with an orange gap under it, plates *Gap under the tile* and *Tile* (on "underneath", 13.35) | Hollow tile / gap | Coin taps: dry tight knocks, then low drummy taps; lift whoosh, pops |
| 14.12 to 14.77 | L04 | Pan to panel 3 | | | Whoosh |
| 14.77 to 19.65 | L04 | Panel 3 | Close-ups of a joint: **FILLED · EVEN** (inks on "joints") and **GAPS** with voids (on "filled"); blue tick on "even" (16.73), ink cross on the gaps. Plan view of the floor inks on "especially": orange dashed ring drawn round the floor trap + **TRAP** on "trap" (18.61), four orange rings at the corners + **CORNERS** on "corners" (19.17) | Rings at trap and corners | Paper, tick, click, pen circles |
| 19.65 to 20.25 | L05 | Pan to the "+ ASK" cell | | | Whoosh |
| 20.25 to 23.41 | L05 | Cell 4 | IF SOMETHING'S OFF; three empty checkboxes (Water runs to the drain · No hollow-sounding tiles · Joints filled and even) on "off"; **Ask how it'll be fixed —** inks on "ask", "fixed"; **before you pay.** in orange on "before" (22.43), underline completes on "pay" (23.11) | before you pay. | Ticks, paper, pen, pop |
| 23.41 to 26.4 | L06 | Opaque note card (page gone) | A NOTE · **Your engineer can confirm what needs redoing.** (lines ink in on "engineer", "confirm", "redoing"), hard-hat line icon | Small rule | Paper |
| 26.4 to 28.73 | L07 | Card content swaps (no overlap) | BEFORE YOU PAY THE TILER · **Save this for tiling day.** Orange bookmark pops on "Save" (26.82); ✓ Water ✓ Tap ✓ Joints; "Your engineer has the final word." | Bookmark | Paper, bookmark, resolve chord |
| 28.73 to 31.20 | — | End card | Card clears to plain cream first, then the full BNB logo (with its own BUILDING BETTER FUTURES line) fades in alone; no other text, no mark | | Shimmer, music fades |

Throughout: BNB mark top right (x 900 to 992, y 156 to 198) until the end card; word-synced caption box (Inter 600 44 px, white box y 1428 to 1514), unspoken words muted, key word per line in orange (pay, puddle, hollow, trap/corners, pay, save; none on the calm L06 line); figure content inside y 230 to 1340 when holding. When zoomed into a panel the rest of the page is faded to paper, and the closing cards sit on an opaque page, so held frames show only the current scene. No numbers other than the manual's panel numbers 1–3 and "3 CHECKS"; no slopes, tile sizes, prices, percentages, faces, hands or other logos.

## 3. Cover frame

| # | Frame | Cover text (overlay if needed, max 6 words) |
|---|---|---|
| **1, PICK** | ≈1.4 s: bucket tipping, water running across the tiles toward the trap, ONE BUCKET. THEN PAY. card | (card already reads as the cover) |
| 2 | ≈7.9 s: panel 1 with the blue "to the drain" floor over the orange PUDDLE floor | WHERE DOES THE WATER GO? |
| 3 | ≈13.6 s: 3D tile lifted over the orange gap, HOLLOW? tag | IS YOUR TILE HOLLOW? |

## 4. Captions, alt text

- Paste-ready Instagram + Facebook captions: `R07_caption.txt` (20 hashtags on Instagram, 4 on Facebook; education-only line in both).
- **Alt text:** "Animated instruction-manual reel. A bucket tips water onto a tiled bathroom floor and it runs toward the floor trap: 'One bucket. Then pay.' A manual page titled 'Tiling day · 3 checks' opens. Panel 1: two small floors, one where water runs to the drain (tick) and one where it sits in an orange puddle in a corner (cross). Panel 2: a coin taps tiles; one tile is outlined in orange, 'Hollow?', and lifts to show a gap in the bed under it. Panel 3: a filled, even grout joint with a tick next to one with gaps, then a floor plan with rings round the floor trap and the corners. Then 'Ask how it'll be fixed — before you pay', a note that your engineer can confirm what needs redoing, and 'Save this for tiling day'. Ends with the BuyNBuild logo."
- **Comment reply template** ("what slope should the floor have?" / "how many hollow tiles is OK?" / "what does it cost to redo?"): "That depends on your bathroom and the tiling method, so your engineer is the right person to check it on site. Do the bucket and tap test before you pay, and ask how anything that's off will be fixed." Never answer with a slope, ratio, count, cost or code in comments.

## 5. Files and rebuild

- `index.html`: all scenes, pure `renderAt(t)`, beats keyed to words with `W(line, word)`; two three.js scenes (full-frame bathroom hook; panel-2 tile section teardown); reuses three.js and fonts from `../style-samples/10-manual-teardown/` and logos from `../brand/` (served over HTTP from the repo root).
- `render.mjs`: Playwright frame capture (SwiftShader GL), JPEG q93 frames.
- `audio/make_audio.py`: original water pour + slam + music bed (felt piano + pad, F major, ~92 BPM, enters with the manual page) + SFX (coin taps, drain gurgle, puddle plop, pen, paper, bookmark) + master; uses `style-samples/tools/synth_audio_lib.py` (needs numpy, scipy, soundfile: `/root/lemo-opuscar/.venv/bin/python`).
- `build.sh`: full rebuild (mix, two-pass loudnorm to -14 LUFS / -1.8 dBTP target, 4 parallel render chunks on port 8785, encode, verify, contact sheet, delete frames).
- `timing_michael.json`: gained `video_total: 31.2` (voice end 28.38 s + end card); nothing else changed.
- Stills: `python3 -m http.server 8785 --bind 127.0.0.1` from the repo root, then `node render.mjs --stills 1.4,7.9,13.6 --out stills`.

## 6. Reviewer checklist (engineer sign-off required before publishing)

- [ ] **[VERIFY] Water test:** pouring one bucket of water on a finished bathroom floor before paying the tiler is safe, sensible advice for homeowners (no risk to fresh grout or to a waterproofing layer that may still be curing; if there is a waiting period before wetting new grout, the caption or a comment should say "once your tiler says the grout has set").
- [ ] **[VERIFY] Slope to drain:** "It should run to the drain, not sit in a puddle" (L02) is the right homeowner-level check of floor slope, and showing water pooling in a low corner as the failure is fair. No slope or ratio is given on screen or in the captions.
- [ ] **[VERIFY] Hollow-tile meaning:** "A hollow sound can mean the tile hasn't bonded underneath" (L03) is accurate and suitably hedged ("can mean"); tapping gently with a coin is an acceptable homeowner method; the teardown (bed touching the tile only round the edges, gap in the middle) is a fair simplified picture of a poorly bonded floor tile. Confirm nothing implies every hollow tile must be redone.
- [ ] **[VERIFY] Joints:** "check the joints are filled and even, especially near the floor trap and corners" (L04) is a fair checklist; the gap close-up (voids in the grout, tiles slightly out of line) is an acceptable pictogram, and the trap and corners are the right places to point at for a wet floor.
- [ ] [VERIFY] The orange "PUDDLE" and "HOLLOW?" marks are read as "ask about this", not as a verdict; the film routes the decision to the engineer (L05/L06).
- [ ] [VERIFY] Hook wording "Pour one bucket of water before you pay the tiler" (approved by the user) does not overstate: it is a quick check, not a full waterproofing test (a separate ponding test of the waterproofing layer, if any, happens before tiling and is out of scope here).
- [ ] [VERIFY] The education-only line ("General guidance only, for education. Your engineer can confirm what needs redoing.") is in both captions, and the on-screen lines "Your engineer can confirm what needs redoing." / "Your engineer has the final word." are acceptable.
