# R102 · "The main door: check more than the wood": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Manual + 3D teardown: hook card with a 3D main door, 4-panel manual page with live 3D parts, fit and finish panels, one orange idea per scene, one slam |
| On-screen hook | CHECK THE WHOLE DOOR. |
| Duration | 28.62 s (voice 0.40 to 25.82 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R102_main_door_michael.mp4` (3.8 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (carpenter) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.21 | Your main door will open and close thousands of times. Check more than the wood. |
| L02 | 5.57 | 9.24 | Look at the frame, the hinges and the lock, not just the design. |
| L03 | 9.64 | 14.47 | Ask how the door is protected from rain and sun, so it doesn't swell or crack. |
| L04 | 14.92 | 19.11 | Once fixed, it should close smoothly, with an even gap all round. |
| L05 | 19.41 | 22.72 | Ask your carpenter about the finish and care for your weather. |
| L06 | 23.22 | 25.82 | Save this before you order the main door. |

## 2. Caption

See `R102_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (carpenter)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** swelling and finish advice. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r102-main-door/lines.json r102-main-door/audio_michael r102-main-door/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- The gap round the door is drawn larger than life so it can be seen. No size is given; the carpenter confirms the right gap.
- "CAN SWELL" and "CAN CRACK" show what may happen to an unprotected door. The carpenter should confirm the swelling and finish advice.
- The hook card "OPENS + CLOSES EVERY DAY." and the small panel labels are our wording; the voice says "thousands of times". The script's on-screen hook is CHECK THE WHOLE DOOR.
- The leaf toran over the door in the hook is decoration only.
