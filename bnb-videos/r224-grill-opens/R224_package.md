# R224 · "Can your window grill open from inside?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | LEAVE A WAY OUT. |
| Duration | 27.53 s (voice 0.40 to 24.75 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R224_grill-opens_michael.mp4` (11.9 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect or fire safety adviser) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.85 | Your grill keeps thieves out. In a fire, can it let you out? |
| L02 | 4.20 | 8.43 | If every window has a fixed grill, the door is your only way out. |
| L03 | 8.83 | 15.38 | On each floor, ask for one window big enough to climb out of, with a grill that opens from inside. |
| L04 | 15.83 | 19.26 | Keep its key close by, where everyone at home knows. |
| L05 | 19.56 | 22.14 | And try it now and then, so it doesn't rust shut. |
| L06 | 22.64 | 24.75 | Save this before you order the grills. |

## 2. Caption

See `R224_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect or fire safety adviser)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that an openable grill is sensible as a second way out | ☐ | |
| V2 | **[VERIFY]** which window suits it, how big the opening must be, and a safe way down from upper floors. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r224-grill-opens/lines.json r224-grill-opens/audio_michael r224-grill-opens/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: window elevation (hook), house plan, house front with one opening window per floor, window with the key beside it, hinge close-up pair.
- Safety reel: no flames, no smoke, no people, no injury. Fire is only mentioned in the voice.
- The script gives no opening size. The reviewer must confirm which window suits this, how big the clear opening must be, and a safe way down from upper floors (V2).
- "Keep the key close by": please also advise on keeping it out of reach from outside (not in the script).
