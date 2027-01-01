# R207 · "Your fridge door needs space too": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | OPEN IT FULLY. |
| Duration | 23.58 s (voice 0.40 to 20.78 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R207_fridge_door_michael.mp4` (11.0 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.12 | The fridge fits the corner perfectly. But can its door open? |
| L02 | 4.47 | 7.95 | If there's a wall right beside it, the door stops halfway. |
| L03 | 8.35 | 10.47 | Then the drawers inside can't slide out. |
| L04 | 10.92 | 14.58 | Leave some gap on the wall side, and a clear space in front. |
| L05 | 14.88 | 18.18 | Draw the fridge on your kitchen plan, with its door open. |
| L06 | 18.68 | 20.78 | Save this before you plan your kitchen. |

## 2. Caption

See `R207_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r207-fridge-door/lines.json r207-fridge-door/audio_michael r207-fridge-door/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: kitchen elevation (hook and save card), top-view close-ups, a sample kitchen plan.
- Top views: the wall lets the door reach about a right angle, and the door's inner racks then sit in the drawer's path. With a gap the door swings past that and the drawer clears it.
- The slam is on "can" ("But can its door open?") so the hook card stays up long enough to read.
