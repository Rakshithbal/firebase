# R98 · "Kitchen sink: one bowl or two?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, sections and plans of the counter, one orange idea per scene, one slam in the hook |
| On-screen hook | FIT YOUR DISHES. |
| Duration | 25.46 s (voice 0.40 to 22.66 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R98_sink_michael.mp4` (11.5 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.58 | Kitchen sink: one big bowl, or two? It depends on how you cook. |
| L02 | 4.93 | 8.23 | One big bowl fits large pots and kadais easily. |
| L03 | 8.63 | 12.45 | Two bowls let you wash and rinse at the same time, if there's room. |
| L04 | 12.89 | 16.69 | Either way, think about a drain board, and space on both sides. |
| L05 | 16.99 | 20.22 | Take your biggest pot to the shop, and see if it fits. |
| L06 | 20.72 | 22.66 | Save this before you choose your sink. |

## 2. Caption

See `R98_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r98-sink/lines.json r98-sink/audio_michael r98-sink/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The reel does not say which sink is better. No sizes are shown; pots and bowls are drawn only to compare fit, not to scale.
- The script has no [VERIFY] items. A plumber may still glance at the drawn trap and waste line (each bowl has its own trap, joined to one waste pipe).
