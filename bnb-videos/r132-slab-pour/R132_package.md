# R132 · "A slab pour shouldn't stop halfway": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: isometric pour, slab section on props, cold-joint close-up, three ready strips, slab plan |
| On-screen hook | DON'T STOP HALFWAY. |
| Duration | 26.27 s (voice 0.40 to 23.48 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R132_slab_pour_michael.mp4` (12.0 MB): -14.1 LUFS integrated, peak -2.0 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.37 | Once a slab pour starts, it shouldn't stop halfway. |
| L02 | 3.72 | 8.57 | If the first part sets before the next part joins it, a weak line can form. |
| L03 | 8.97 | 12.72 | It's called a cold joint, and water may find its way in there. |
| L04 | 13.17 | 17.45 | So before you start, check the material, the people and a backup machine. |
| L05 | 17.75 | 21.47 | If the pour has to stop, your engineer should decide where. |
| L06 | 21.97 | 23.48 | Save this for slab day. |

## 2. Caption

See `R132_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what a cold joint is and why it matters | ☐ | |
| V2 | **[VERIFY]** that planned stops are the engineer's decision. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r132-slab-pour/lines.json r132-slab-pour/audio_michael r132-slab-pour/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
