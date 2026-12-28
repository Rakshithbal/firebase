# R62 · "More water makes concrete easy, not strong": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35/R46 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam (A TRADE on "trade") |
| On-screen hook | EASY ≠ STRONG. |
| Duration | 29.67 s (voice 0.40 to 26.88 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R62_water_in_concrete_michael.mp4` (19.6 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.88 | Adding extra water to make the concrete easier to pour? That's a trade. |
| L02 | 5.23 | 9.55 | A wetter mix flows easily, but it can end up weaker once it sets. |
| L03 | 9.95 | 15.16 | The water in the mix should follow what your engineer set, not what's easiest on the day. |
| L04 | 15.61 | 20.67 | If the mix looks too runny, or someone keeps adding water from a hose, ask why. |
| L05 | 20.97 | 24.51 | Agree on the mix before slab day, and who checks it on site. |
| L06 | 25.01 | 26.88 | Save this before your slab day. |

## 2. Caption

See `R62_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that extra water can reduce strength | ☐ | |
| V2 | **[VERIFY]** that the engineer sets the water in the mix. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r62-water-in-concrete/lines.json r62-water-in-concrete/audio_michael r62-water-in-concrete/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
