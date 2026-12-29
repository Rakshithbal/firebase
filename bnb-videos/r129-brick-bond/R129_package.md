# R129 · "Brick joints shouldn't line up": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: wall elevation, joint close-up, crack-path pair, isometric corner |
| On-screen hook | BREAK THE LINE. |
| Duration | 26.66 s (voice 0.40 to 23.86 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R129_brick_bond_michael.mp4` (11.5 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.10 | Look at the upright joints in your brick wall. They shouldn't line up. |
| L02 | 4.45 | 8.52 | Each brick should sit across the joint below it. That's called the bond. |
| L03 | 8.92 | 12.66 | When joints stack in one line, a crack gets an easy path. |
| L04 | 13.11 | 16.86 | Check the corners too. The two walls should lock into each other. |
| L05 | 17.16 | 21.47 | See a long straight joint? Ask your engineer while the wall is still low. |
| L06 | 21.97 | 23.86 | Save this for your next site visit. |

## 2. Caption

See `R129_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the bond description | ☐ | |
| V2 | **[VERIFY]** that stacked joints give cracks an easier path. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r129-brick-bond/lines.json r129-brick-bond/audio_michael r129-brick-bond/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
