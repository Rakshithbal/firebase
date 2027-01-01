# R223 · "Plan the curtains before the ceiling": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | LEAVE ROOM FOR THE ROD. |
| Duration | 26.33 s (voice 0.40 to 23.54 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R223_curtain-rod_michael.mp4` (11.7 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (ceiling contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.11 | The false ceiling is done. Now where will the curtain rod go? |
| L02 | 4.46 | 8.54 | If the ceiling comes down to the window, there's no wall left above it. |
| L03 | 8.94 | 12.61 | And screws in a thin ceiling board can pull out with the weight. |
| L04 | 13.06 | 17.68 | So decide first: a rod on the wall, or a track with support above it. |
| L05 | 17.98 | 21.10 | Tell your ceiling contractor before the frame goes up. |
| L06 | 21.60 | 23.54 | Save this before your false ceiling. |

## 2. Caption

See `R223_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (ceiling contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a curtain track needs support above the ceiling board. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r223-curtain-rod/lines.json r223-curtain-rod/audio_michael r223-curtain-rod/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: window elevation (hook), section at the window head, close-up of screws in the board, two-option section pair, ceiling plan looking up, finished window on the save card.
- The support above the track is drawn as a generic block fixed to the slab. Its material and fixing are for the ceiling contractor to decide (V1).
- No weights, gaps or board thickness are stated.
