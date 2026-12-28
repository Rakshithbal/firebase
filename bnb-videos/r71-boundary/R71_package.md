# R71 · "Mark the boundary before you dig": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint: plot plans, a sample survey sketch and approved plan, a surveyor's instrument with pegs and string, then a trench section; sequential scene changes, one slam |
| On-screen hook | MARK IT. THEN DIG. |
| Duration | 25.15 s (voice 0.40 to 22.35 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R71_boundary_michael.mp4` (12.0 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (surveyor or local authority) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.67 | Don't dig until you know exactly where your plot ends. |
| L02 | 4.02 | 8.19 | Match the corners on the ground with your survey sketch and approved plan. |
| L03 | 8.59 | 12.53 | A surveyor can mark them, so the walls start in the right place. |
| L04 | 12.97 | 16.47 | Then mark where the building sits inside, as per the plan. |
| L05 | 16.77 | 19.86 | Do it before the first trench, with your engineer there. |
| L06 | 20.36 | 22.35 | Save this before the ground-breaking. |

## 2. Caption

See `R71_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (surveyor or local authority)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** boundary marking practice | ☐ | |
| V2 | **[VERIFY]** use of the survey sketch. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r71-boundary/lines.json r71-boundary/audio_michael r71-boundary/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
