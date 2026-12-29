# R167 · "Per square foot of what?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy drafting paper, white line drawings in section, plan and elevation, one orange idea per scene, captions locked to the voice |
| On-screen hook | WHICH AREA? |
| Duration | 26.03 s (voice 0.40 to 23.25 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R167_which_area_michael.mp4` (11.9 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer or architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.29 | The rate is per square foot. But square foot of what? |
| L02 | 3.64 | 8.95 | Carpet area is the floor inside your walls. Built-up area counts the walls too. |
| L03 | 9.35 | 13.30 | Some quotes also count the balcony, the stairs or the terrace. |
| L04 | 13.75 | 15.96 | Same rate, bigger area, bigger bill. |
| L05 | 16.26 | 20.68 | Ask which area is used, and have it marked on your plan before you sign. |
| L06 | 21.18 | 23.25 | Save this before you compare quotes. |

## 2. Caption

See `R167_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer or architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the plain-word definitions of carpet and built-up area. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r167-which-area/lines.json r167-which-area/audio_michael r167-which-area/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
