# R66 · "Dry bricks drink your mortar": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R47/R48/R61 engine): paper, Inter + Plex Mono, three.js brick pile and part-built wall, a mortar joint letting go, three kinds of block and a brick stack wetted by hose, one orange idea per scene, one slam |
| On-screen hook | ASK ABOUT WETTING. |
| Duration | 25.23 s (voice 0.40 to 22.44 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R66_dry_bricks_michael.mp4` (4.3 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.44 | Bricks going straight from the pile into the wall? Ask one question. |
| L02 | 4.79 | 8.96 | Many clay bricks are wetted first, so they don't pull water out of the mortar. |
| L03 | 9.36 | 12.15 | Mortar that dries too fast may not bond well. |
| L04 | 12.60 | 16.82 | Not every block needs the same treatment, so ask what yours need. |
| L05 | 17.12 | 19.91 | Ask your engineer, and check it's being done on site. |
| L06 | 20.41 | 22.44 | Save this before the walls go up. |

## 2. Caption

See `R66_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** wetting clay bricks before laying | ☐ | |
| V2 | **[VERIFY]** that blocks differ | ☐ | |
| V3 | **[VERIFY]** bonding wording. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r66-dry-bricks/lines.json r66-dry-bricks/audio_michael r66-dry-bricks/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 25.23 s (target voice end 22.44 + 2.8 = 25.24) · 757 frames (expected 757) · -13.9 LUFS (ebur128) · peak -1.8 dBFS · 1080x1920, 30 fps, H.264 + AAC
- On-screen hook: ASK ABOUT WETTING. Slam on "Ask" (3.42 s).
- For the reviewer: panel 1 is a diagram (a dry brick pulls the water up, the mortar pales and cracks; a wetted brick leaves it there). Panel 3 names three generic types not in the script (AAC block, clay brick, concrete block), each with only a question mark. Panel 4 shows clay bricks wetted with a hose; the script does not name a method. No soaking time or mix is shown.
- Not verified: the mix was measured, not listened to. Word times are estimated by length, not forced-aligned.
