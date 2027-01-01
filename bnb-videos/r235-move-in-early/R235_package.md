# R235 · "Can we move in before it's finished?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, one orange idea per scene, logo end card |
| On-screen hook | SAFE BEFORE PRETTY. |
| Duration | 29.96 s (voice 0.40 to 27.16 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R235_move_in_early_michael.mp4` (13.0 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.53 | "Can we move in before the work is finished?" Maybe. Check four things. |
| L02 | 4.88 | 10.29 | One, water and a working toilet. Two, safe wiring, with no open wires. |
| L03 | 10.69 | 14.29 | Three, railings on the stairs, the balcony and the terrace. |
| L04 | 14.74 | 18.04 | Four, doors that lock. Paint and cupboards can wait. |
| L05 | 18.34 | 23.58 | Ask your engineer first, and check if your local authority needs a completion paper. |
| L06 | 24.08 | 27.16 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R235_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the four basic checks | ☐ | |
| V2 | **[VERIFY]** (electrician) what makes the wiring safe to live with | ☐ | |
| V3 | **[VERIFY]** (local authority) whether a completion or occupancy paper is needed before moving in. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r235-move-in-early/lines.json r235-move-in-early/audio_michael r235-move-in-early/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: house elevation, two cut-away panes, a section through stair, balcony and terrace, a door with a lens on the lock, an office front with a paper.
- The wiring pane shows an open box against a closed one. It is not a wiring diagram. Electrician to confirm what makes the wiring safe to live with.
- The completion paper is a sample with a question mark, because the rule differs by local authority.
- No railing height or other figure is shown.
