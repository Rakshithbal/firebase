# R09 · "Tap test before plastering is paid": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Format | Instagram reel, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz 192 kbps |
| Title | Tap test before plastering is paid |
| Style | Style 10 "instruction manual + teardown" (approved sample `style-samples/10-manual-teardown/`): cream manual page with numbered panels, camera zooms into panels, flat pictogram crossfades into a 3D exploded wall (three.js), ink leaders + white plates, one orange (#EF4B06) idea per scene, one accent |
| Duration | 38.36 s (VO 0.40 to 35.36 s, logo end card 35.71 to 38.36 s) |
| Voice | ElevenLabs **Ruhaan**, voice_id `iae6jJUCSBOtTkBXKD65`, model `eleven_v4`; `audio_ruhaan/narration.mp3` placed at t = 0.40 s; word timings `timing_ruhaan.json` |
| Licence | **The ElevenLabs free plan has no commercial licence. Upgrade to Creator (or above) before publishing.** |
| Master | `out/R09_tap_test_ruhaan.mp4`: -14.0 LUFS integrated, -1.8 dBTP true peak (measured on the MP4) |
| Music / SFX | Original, synthesized in `audio/make_audio.py` (no samples) |
| Status | **Blocked until the reviewer checklist (section 6) is signed by an engineer.** |

## 1. Script (locked, `lines.json`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.56 | Before you pay for plastering, tap the walls. |
| L02 | 3.84 | 8.00 | Plaster that hasn't bonded to the wall can leave hollow pockets behind it. **[VERIFY]** |
| L03 | 8.48 | 11.72 | Tap gently with a coin or a key, and listen. **[VERIFY]** |
| L04 | 12.00 | 18.32 | A solid wall sounds dull and firm. A hollow patch sounds different, almost like a drum. **[VERIFY]** |
| L05 | 18.64 | 23.48 | Mark every hollow spot with chalk, and check corners and around windows too. **[VERIFY]** |
| L06 | 23.76 | 28.24 | Then ask your contractor how they'll fix them, before the paint covers everything. |
| L07 | 29.12 | 33.12 | General guidance. Your engineer can tell you what needs redoing. |
| L08 | 33.52 | 35.36 | Save this for plastering day. |

## 2. Beat table

| Time (s) | Line | Camera | On screen | Orange idea | Sound |
|---|---|---|---|---|---|
| 0.00 to 3.40 | L01 | Full manual page, slow push | Kicker PLASTERING DAY · CHECK 01, headline **TAP TEST · BEFORE YOU PAY**, four panels (1 TAP, 2 WHY, 3 HOW, 4 LISTEN); panels 3–4 sit faint until reached. Pictogram person taps the wall twice on "tap" (2.40) | Coin + tap ripples | Two knuckle/coin taps on "tap" |
| 3.42 to 4.29 | L02 | Zoom into panel 2 | | | Whoosh |
| 4.29 to 8.10 | L02 | Panel 2 | Flat wall crossfades to 3D brick wall; plaster layer lifts off on "bonded" (4.96); plates *Plaster*, *Brick wall*; **HOLLOW GAP** glows and plate pops on "hollow" (6.56) | Hollow gap | Pops on plates |
| 8.10 to 8.85 | L03 | Pan to panel 3 | | | Whoosh |
| 8.85 to 11.70 | L03 | Panel 3 | Coin taps the wall on "coin" (9.80), key on "key" (10.32), ink ripples; **LISTEN** sound arcs on "listen" (11.04) | LISTEN arcs | Coin tap, key tap, soft shimmer |
| 11.70 to 12.30 | L04 | Pan to panel 4 | | | Whoosh |
| 12.30 to 18.12 | L04 | Panel 4 | SOLID row: short, quickly-dying wave on "sounds" (12.96), DULL (13.44) · FIRM (14.08) + blue check. HOLLOW row: section with gap, ringing wave on "sounds" (15.84), DIFFERENT on "different" | — | Dull short knock; hollow knock with cavity ring |
| **17.60** | L04 | Panel 4, 3-frame shake | **The one accent:** hollow wave turns orange and swells, **DRUM-LIKE** plate + ✗ pop on "drum" | Drum wave | Ringing drum tone, music bed dips |
| 18.12 to 18.62 | L04 | Zoom out to page | | | |
| 18.62 to 19.22 | L05 | Page turn (page 2 slides in) | Kicker PLASTERING DAY · CHECK 02, headline **MARK IT · ASK ABOUT IT**, panels 5 MARK, 6 ASK | | Paper flick |
| 19.22 to 23.46 | L05 | Push on panel 5 | Wall elevation with a room corner and a window; orange chalk circles drawn on "hollow" (19.44), "spot" (19.76), "chalk" (20.32) and once more; blue dashed **CORNERS** highlight on "corners" (21.48), **AROUND WINDOWS** on "windows" (22.64) | Chalk circles | Chalk scribbles, pops |
| 23.46 to 26.26 | L06 | Push on panel 6 | Checklist: ASK YOUR CONTRACTOR, "How will you fix these?" types on, orange underline on "fix" (25.68); "Before the paint goes on." on "before" (26.56) | Underline | Paper, pencil |
| 26.26 to 28.90 | L06 | Back to page | Paint roller enters panel 5 on "paint" (26.88) and paints over the wall, covering a chalk mark, by "everything" | | Roller |
| 28.67 to 33.10 | L07 | Page dims, note card rises | A NOTE · **General guidance.** / "Your engineer decides what needs redoing." (on "Your", 30.64) + hard-hat pictogram | Short rule | Paper |
| 33.17 to 35.71 | L08 | Card swaps | BEFORE THE PAINT · **Save this for plastering day.** Orange bookmark pops on "Save" (33.52); "Tap · listen · mark · ask" | Bookmark | Bookmark thup, resolve chord |
| 35.71 to 38.36 | — | End card | Full BNB logo (orange) on cream, TAP TEST · PLASTERING DAY | | Shimmer, music fades |

Throughout: BNB mark top right (x 900 to 992, y 156 to 198) until the end card; word-synced caption box (Inter 600 44 px, box y 1428 to 1514), unspoken words muted, key word of each scene in orange; all figure content inside y 230 to 1340 when holding. No numbers other than the manual's panel/check numbers, no prices, percentages, specs, faces, or other logos.

## 3. Cover frame

| # | Frame | Cover text (overlay if needed, max 6 words) |
|---|---|---|
| **1, PICK** | ≈17.9 s: panel 4, SOLID vs HOLLOW with the orange DRUM-LIKE wave | **TAP YOUR WALLS FIRST** |
| 2 | ≈6.9 s: 3D teardown with HOLLOW GAP | WHAT'S BEHIND YOUR PLASTER? |

## 4. Captions, alt text

- Paste-ready Instagram + Facebook captions: `R09_caption.txt` (21 hashtags on Instagram, 4 on Facebook; education-only disclaimer line in both).
- **Alt text:** "Animated instruction-manual reel. A pictogram person taps a wall. Zooming into the manual, a 3D brick wall shows its plaster layer lifting off to reveal an orange hollow gap. A coin and a key tap the wall, then a side-by-side shows a solid wall's short, dull sound wave and a hollow patch's ringing, drum-like wave. Chalk circles mark hollow spots on a wall with a corner and a window, a checklist asks the contractor 'How will you fix these?', and a paint roller starts covering the wall. A note says this is general guidance and your engineer decides what needs redoing. Ends with 'Save this for plastering day' and the BuyNBuild logo."
- **Comment reply template** ("how much does re-plastering cost?" / "how big a hollow patch is acceptable?"): "That depends on your wall and what your engineer finds, so they're the right person to ask. Mark the spots and take them to that conversation." Never answer with a cost, size, percentage or code in comments.

## 5. Files and rebuild

- `index.html`: all scenes, pure `renderAt(t)`, beats keyed to words with `W(line, word)`; reuses three.js and fonts from `../style-samples/10-manual-teardown/` and logos from `../brand/` (served over HTTP from the repo root).
- `render.mjs`: Playwright frame capture (SwiftShader GL), JPEG q93 frames.
- `audio/make_audio.py`: original music bed (felt piano + pad, F major, ~84 BPM) + SFX + master; uses `style-samples/tools/synth_audio_lib.py` (needs numpy, scipy, soundfile: `/root/lemo-opuscar/.venv/bin/python`).
- `build.sh`: full rebuild (narration offset, mix, two-pass loudnorm to -14 LUFS / -1.5 dBTP, 4 parallel render chunks, encode, verify, contact sheet, delete frames). ~3 min.
- Stills: `python3 -m http.server 8771 --bind 127.0.0.1` from the repo root, then `node render.mjs --stills 2.6,6.9,17.9 --out stills`.

## 6. Reviewer checklist (engineer sign-off required before publishing)

- [ ] **[VERIFY] with an engineer: "a hollow sound when tapped can indicate plaster not bonded to the wall"** (L02, L04, and the 3D "HOLLOW GAP" visual).
- [ ] [VERIFY] Tapping "gently with a coin or a key" is a reasonable, non-damaging way for a homeowner to check fresh plaster, and when after plastering it is sensible to do it (L03).
- [ ] [VERIFY] "A solid wall sounds dull and firm; a hollow patch sounds different, almost like a drum" is a fair description for homeowners (L04, DULL · FIRM / DRUM-LIKE labels).
- [ ] [VERIFY] Corners and around windows are reasonable places to check specially (L05). The film shows them as places to check, not as places that are always hollow.
- [ ] [VERIFY] Marking with chalk is acceptable on the plaster surface and won't interfere with repair or painting (L05).
- [ ] [VERIFY] The advice to raise the fix with the contractor before painting (L06) and the disclaimer "Your engineer decides what needs redoing" (on screen; VO says "can tell you") are worded acceptably.
- [ ] The 3D wall (brick, plaster layer, gap) is a schematic, not to scale. Confirm the simplification is not misleading.
- [ ] Captions match the VO word for word; no numbers, prices, percentages or specs on screen; no faces; only BNB branding.
- [ ] ElevenLabs plan upgraded to Creator (commercial licence) before publishing.
