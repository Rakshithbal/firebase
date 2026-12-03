# R17 · "Check the steel before the slab is poured": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · The Honest Builder's Guide · Hubballi-Dharwad |
| Format | Instagram reel, vertical 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Title | Check the steel before the slab is poured |
| Style | "Editorial blueprint" house style (R05 v2 DESIGN.md / R16 engine): navy blueprint grid, Fraunces headline, Plex Mono kicker, Inter captions, one orange (#EF4B06) idea per scene, one slam |
| Duration | 36.84 s (VO 0.40 to 33.84 s; logo end card 34.34 to 36.84 s) |
| Voice | ElevenLabs **Ruhaan**, voice_id `iae6jJUCSBOtTkBXKD65`, model `eleven_v4`; `audio_ruhaan/narration.mp3`, placed at t = 0.40 s; word times in `timing_ruhaan.json` |
| Licence | **The ElevenLabs free plan has no commercial licence. Upgrade to Creator (or higher) before publishing.** |
| Master | `out/R17_steel_slab_ruhaan.mp4`: -13.9 LUFS integrated, true peak -1.6 dBTP (measured on the MP4, ebur128) |
| Status | **Blocked until a structural engineer signs Section 7.** |

## 1. Script (locked, `lines.json`)

| Line | Start | End | Voiceover (verbatim) |
|---|---|---|---|
| L01 | 0.40 | 5.68 | Before the slab is poured, look at the steel. Once concrete covers it, you can't. |
| L02 | 6.16 | 11.92 | Ask your engineer to check the bars against the drawing: size, spacing and placement. |
| L03 | 12.16 | 16.72 | Look for cover blocks under the bars, so the steel isn't lying on the shuttering. |
| L04 | 16.96 | 19.96 | Check the bars are tied and held firmly in place. |
| L05 | 20.16 | 23.24 | And look for heavy rust or loose scale on the bars. |
| L06 | 23.44 | 27.60 | If something doesn't match, ask before the pour, not after. |
| L07 | 27.92 | 31.92 | Your engineer signs off the steel. This is just what to ask about. |
| L08 | 32.32 | 33.84 | Save this for slab day. |

## 2. Beat table

| Scene | Time (s) | Kicker · headline | Figure and word-locked beats | Orange idea |
|---|---|---|---|---|
| s1 | 0.00 to 5.91 | 01 — Before the pour · *Check the steel first.* | Slab section: shuttering on props, edge forms, bottom steel on cover blocks, visible from frame 1. SHUTTERING label on "slab"; STEEL callout on "steel"; concrete pours in left to right on "covers" (4.24) with a pour stream; hard stop (pause mark) on "can't" (5.28), then the pour rewinds back to bare steel | Pause / rewind mark |
| s2 | 5.91 to 11.91 | 02 — Drawing vs site · *Match the drawing.* | Drawing sheet (left, appears on "engineer") vs bars on plywood (right, on "bars"); compare arrows on "against"; sheet border lights on "drawing". Word-only dimension arrows plus tick tags on "size" (9.68), "spacing" (10.44), "placement" (11.12). Fig. 2 | The three ticks |
| s3 | 11.91 to 16.71 | 03 — Cover blocks · *Steel sits on cover blocks.* | Enlarged section: bar on cover blocks over the shuttering; the gap under the bar is highlighted orange with a COVER dimension on "cover"; COVER BLOCK callout on "blocks", BARS on "bars". On "lying" (15.44) it shrinks left (✓ ON COVER BLOCKS) and the ✗ variant appears right (bar on the board, LYING ON THE SHUTTERING, red ✗ on "shuttering"). Fig. 3 | The gap |
| s4 | 16.71 to 19.91 | 04 — Tied in place · *Tied and held firm.* | Plan close-up of a bar crossing; bars wobble (LOOSE?) until "tied" (17.80), wire X wraps, pigtail twists then stops on "firmly"; BINDING WIRE callout; TIED · HELD FIRMLY tag on "held" | Binding wire |
| s5 | 19.91 to 23.19 | 05 — Rust and scale · *Look closer.* | Long bar; magnifier opens on "heavy" (20.72); rust patches grow on "rust", scale flakes lift and fall on "loose" (21.76); HEAVY RUST · LOOSE SCALE tag on "scale". Fig. 5 | Magnifier ring |
| s6 | 23.19 to 27.67 | 06 — If it doesn't match | *If something doesn't match…* then **the slam** on "ask" (25.20): "Ask before / the pour," lands big with a 3-frame shake and stamp hit; orange underline draws under "before" (25.44); "not after." in muted italic on "not" | Underline on "before" (the only slam) |
| s7 | 27.67 to 32.07 | 07 — Who signs off | Calm card: BEFORE SLAB DAY · "Your engineer signs off the steel." (signature stroke on "signs") · "This is what to ask about." + disclaimer line | Card edge bar |
| s8 | 32.07 to 36.84 | (hero) *Save this for slab day.* | Orange bookmark on "Save"; logo end card from 34.34 s with BUYNBUILD · THE HONEST BUILDER'S GUIDE | Bookmark |

Throughout: rail BEFORE THE POUR · SLAB STEEL at y 296 with chapter progress; BNB mark top right (x 900–990, y 150–~200); content inside y 230–1340; word-synced captions (Inter 44, unspoken muted → spoken chalk) at y ≈1420–1530; grain + vignette.

No numbers, bar sizes, spacing values, prices or percentages anywhere on screen (only kicker 0N and FIG. N). No faces, no logos except BNB.

## 3. Cover frame

| # | Cover | Notes |
|---|---|---|
| **1, PICK** | Frame ≈2.9 s: *Check the steel first.* over the bare slab steel with the STEEL callout | Hook headline + clear subject. Frame 0 also works (headline + steel already on screen). |
| 2 | Frame ≈27.2 s: "Ask before the pour, not after." | Strong type cover; less context. |

Cover text option (max 6 words): CHECK THE STEEL FIRST.

**Alt text:** "Animated blueprint-style reel. A slab section shows steel bars on cover blocks over shuttering; concrete pours over it, then rewinds to the bare steel. A drawing is compared with bars on site with ticks for size, spacing and placement. A close-up shows bars resting on cover blocks with a gap under them, versus bars lying on the shuttering. Binding wire is twisted at a bar crossing. A magnifier shows heavy rust and loose scale on a bar. Large type reads 'Ask before the pour, not after.' A card says 'Your engineer signs off the steel. This is what to ask about.' Ends with 'Save this for slab day' and the BuyNBuild logo."

## 4. Sound

- Music: original, synthesized (`audio/make_audio.py`, house palette: felt piano, warm pad, bass, soft pluck pulse), D minor colour through the checks; the bed tape-stops with the hook on "can't", dips for the slam, then lifts into F major just after "Ask before the pour"; resolve chord on "Save".
- SFX (synthesized): pour rumble, tape-stop + rewind on "can't", paper flick and pops for the drawing, tick + pop on size / spacing / placement, thud on "lying", accelerating wire-twist clicks, lens swell and falling flake ticks, the one stamp hit on "ask" (L06), signature chime, bookmark, end shimmer.
- Mix: voice HPF + 2.5:1 compression; music -12 LU, ducked 9 dB under speech; SFX -15 LU; limiter, then two-pass ffmpeg loudnorm (I -14, TP -1.5, linear). **Measured on the MP4: -13.9 LUFS, -1.6 dBTP.**

## 5. Files and rebuild

- `index.html` (pure `renderAt(t)`, every beat on a spoken word via `W(line, word)`), `render.mjs` (Playwright JPEG frame capture), `audio/make_audio.py`, `build.sh`, `fonts/` (Fraunces, Inter, IBM Plex Mono, OFL).
- Rebuild everything: `sh build.sh` (~2.5 min; frames are deleted only after a verified encode). Stills: `node render.mjs --stills 2.9,10.5,15.8 --out stills`.
- Captions: `R17_caption.txt` (Instagram + Facebook).

## 6. Editor notes / open questions

- VO says "This is **just** what to ask about"; the card text follows the brief ("This is what to ask about."). Captions are verbatim VO.
- The on-screen disclaimer reads "General guidance. Your engineer signs off the steel." (s7, s8).
- Series rail text "BEFORE THE POUR · SLAB STEEL" was chosen for this reel; change in `chrome()` if R17 belongs to a named series.

## 7. Reviewer checklist (structural engineer gate)

**Rule:** do not publish until a qualified structural engineer has ticked every line. Education only.

| # | Statement as voiced / shown | Where | OK? | Note |
|---|---|---|---|---|
| E1 | Steel should be checked before the pour; it can't be seen once concrete covers it. | L01 · s1 | ☐ | |
| E2 | The engineer checks bars against the drawing: size, spacing, placement. | L02 · s2 tick tags, word-only dimension arrows | ☐ | No values shown. |
| E3 | **[VERIFY] with an engineer:** cover blocks under the bars, so steel isn't lying on the shuttering. | L03 · s3 (gap highlighted, COVER dimension word-only; ✗ variant) | ☐ | Confirm the drawing (blocks under the bottom bars, bar not touching the board) is a fair simplification; no cover value is given. |
| E4 | **[VERIFY] with an engineer:** bars tied and held firmly in place (binding wire at crossings). | L04 · s4 wire tie + twist, TIED · HELD FIRMLY | ☐ | Confirm wording/expectation (e.g. which crossings must be tied) and that the drawn tie is acceptable. |
| E5 | **[VERIFY] with an engineer:** "heavy rust or loose scale" on the bars is something to look for and ask about. | L05 · s5 magnifier, HEAVY RUST · LOOSE SCALE | ☐ | Confirm the guidance and that the visual doesn't imply light surface rust is a defect. |
| E6 | If something doesn't match, ask before the pour, not after. | L06 · s6 slam | ☐ | |
| E7 | The engineer signs off the steel; the reel is only what to ask about. | L07 · s7 card + disclaimer | ☐ | |
| E8 | No numbers (bar sizes, spacing, cover, prices, percentages), no faces, no logos except BNB, nothing about what BNB sells, no blame on builders or engineers. | All | ☐ | |

**Sign-off:** Engineer name ____________ · Date ____________ · Changes required ____________

## 8. Credits

Script: BNB content team (locked). Voice: ElevenLabs Ruhaan (eleven_v4); commercial use needs a paid plan. Visuals: code-drawn on canvas in the BNB editorial house style; fonts Fraunces, Inter, IBM Plex Mono (OFL). Music and SFX: original, synthesized in numpy. Logo: BUYNBUILD brand files.
