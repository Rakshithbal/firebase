# R240 · "Open kitchen or closed kitchen?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Style experiment: painted cutaway of two homes (canvas, flat colour and soft shadows) with Blueprint header and captions; orange smoke is the one idea |
| On-screen hook | WHERE WILL THE SMOKE GO? |
| Duration | 27.96 s (voice 0.40 to 25.16 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R240_open_closed_kitchen_michael.mp4` (12.6 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.41 | Open kitchen, or closed? Think about the day you fry fish. |
| L02 | 4.75 | 8.04 | An open kitchen feels bigger, and the cook isn't alone. |
| L03 | 8.45 | 12.60 | But smoke, smell and noise reach the hall, and it has to stay tidy. |
| L04 | 13.05 | 17.79 | A closed kitchen keeps all that inside. But it needs its own window and light. |
| L05 | 18.09 | 22.59 | There's a middle way too. A wide opening, with a sliding door you can shut. |
| L06 | 23.09 | 25.16 | Save this before you freeze your plan. |

## 2. Caption

See `R240_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (general guidance only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r240-open-closed-kitchen/lines.json r240-open-closed-kitchen/audio_michael r240-open-closed-kitchen/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

Style experiment: this reel uses a painted cutaway of two homes (flat colour, soft shadows) instead of Blueprint line drawings. The header, captions, BNB colours, one slam and the end card are the same as the other reels.

The orange puffs stand for smoke. In the closed kitchen they are shown leaving through the kitchen's own window.
