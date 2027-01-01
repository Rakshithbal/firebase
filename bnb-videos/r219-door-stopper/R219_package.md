# R219 · "The dent behind every door": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | STOP THE DOOR. |
| Duration | 23.97 s (voice 0.40 to 21.18 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R219_door-stopper_michael.mp4` (10.9 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.00 | New house, and there's already a dent in the wall. Who did it? The door handle. |
| L02 | 5.35 | 8.33 | One strong wind, and the handle hits the wall. |
| L03 | 8.73 | 12.10 | It chips the paint, breaks the plaster, and can crack a tile. |
| L04 | 12.55 | 15.57 | A small door stopper on the floor or wall ends that. |
| L05 | 15.87 | 19.02 | Fix it where the door stops, but not where people walk. |
| L06 | 19.52 | 21.18 | Save this before you move in. |

## 2. Caption

See `R219_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (general guidance only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r219-door-stopper/lines.json r219-door-stopper/audio_michael r219-door-stopper/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: elevation (hook), plan with the door swinging, three damage close-ups, side section of two stoppers, plan with the walking line.
- The two stoppers are generic shapes, not products. Fixing into a tiled floor or wall needs care: the installer should check for pipes and wires before drilling (not in the script).
