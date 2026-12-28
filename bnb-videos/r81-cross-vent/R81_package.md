# R81 · "Cross ventilation: give the air a way out": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint: a room cut open, then plan views with moving air streams, a sliding wardrobe and a sample house plan; sequential scene changes, one slam |
| On-screen hook | IN ONE SIDE, OUT THE OTHER. |
| Duration | 27.32 s (voice 0.40 to 24.52 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R81_cross_vent_michael.mp4` (13.1 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.17 | A big window isn't enough. The air also needs a way out. |
| L02 | 4.52 | 7.97 | A room with openings on only one wall can stay stuffy. |
| L03 | 8.37 | 13.31 | Put a window or vent on the opposite or side wall, so air flows across. |
| L04 | 13.76 | 17.88 | Keep the path clear. A wardrobe in front of it blocks the breeze. |
| L05 | 18.18 | 21.58 | Ask your architect to show you how air moves through each room. |
| L06 | 22.08 | 24.52 | Save this before you finalise your plan. |

## 2. Caption

See `R81_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** cross-ventilation advice. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r81-cross-vent/lines.json r81-cross-vent/audio_michael r81-cross-vent/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 27.32 s (target 27.32: voice end 24.52 + 2.8) · 820 frames · 1080x1920, 30 fps, H.264 + AAC · -13.9 LUFS · true peak -1.8 dBTP
- Slam: the far wall turns orange, NO WAY OUT, on "enough".
- Notes: air streams are illustrative, not a flow calculation. The room door is drawn and labelled DOOR SHUT so that "openings on only one wall" is true in the drawing. L04 says "a wardrobe in front of it": shown as a wardrobe sliding in front of the far (outlet) window. The script estimates ~25 s; the voice makes it 27.3 s.
- Checked: probe stills of every scene and the final contact sheet. Not verified: I did not listen to the audio (levels measured only).
