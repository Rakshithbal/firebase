# R134 · "Planks, not bars": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R61/R64 engine): hook card over a live 3D model, four-panel manual page, live 3D panels |
| On-screen hook | PLANKS, NOT BARS. |
| Duration | 24.70 s (voice 0.40 to 21.90 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R134_slab_planks_michael.mp4` (5.2 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.85 | Just before the slab is poured, who's walking on your steel? |
| L02 | 4.20 | 7.57 | The top bars can bend down under all those footsteps. |
| L03 | 7.97 | 11.06 | Once they sink, they're not where the engineer drew them. |
| L04 | 11.51 | 15.42 | Ask for planks to walk on, and supports under the top bars. |
| L05 | 15.72 | 19.90 | Check once more with your engineer, just before the concrete arrives. |
| L06 | 20.40 | 21.90 | Save this for slab day. |

## 2. Caption

See `R134_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that top bars can be pushed down and need supports. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r134-slab-planks/lines.json r134-slab-planks/audio_michael r134-slab-planks/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- No people: footsteps are boot prints that push the top bars down. The sag is exaggerated so it reads on a phone.
- Supports are drawn as bent-bar chairs between the deck and the top bars. Type and spacing are for the engineer, so none is stated.
- The slab section is labelled as a sample, with no cover or depth figures.
