# R184 · "The thin wire that holds your steel": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js): 3D hook card, four numbered panels, save card, logo end card |
| On-screen hook | DON'T SKIP THE TIES. |
| Duration | 26.97 s (voice 0.40 to 24.17 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R184_binding_wire_michael.mp4` (4.7 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.91 | See this thin wire? It keeps your steel where it belongs. |
| L02 | 4.26 | 8.15 | It's binding wire. It ties the bars together where they cross. |
| L03 | 8.55 | 12.10 | During the pour, heavy wet concrete pushes on the steel. |
| L04 | 12.54 | 16.30 | Loose bars can slide, and the gaps on the drawing are lost. |
| L05 | 16.60 | 21.95 | Before the pour, push a few bars gently by hand. Ask for loose ones to be tied. |
| L06 | 22.45 | 24.17 | Save this before slab day. |

## 2. Caption

See `R184_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that ties hold bars in position during the pour | ☐ | |
| V2 | **[VERIFY]** that gently pushing bars by hand is a fair first look. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r184-binding-wire/lines.json r184-binding-wire/audio_michael r184-binding-wire/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Each crossing shows one diagonal loop of wire, twisted on top. Real sites use other tie patterns too. Engineer to confirm the picture is fair.
- Panel 2 shows the steel trembling as the wet concrete rolls in, with three blue arrows. The steel sits on cover blocks above the shuttering.
- Panel 3 exaggerates how far loose bars slide, so the lost gap is easy to see. The sample drawing has no figures.
- Panel 4 uses a work glove as an object, no person.
