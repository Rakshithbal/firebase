# R123 · "Honeycombing: don't plaster over it yet": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: column face, close-up lens, cut sections, photo-mark-leave panels |
| On-screen hook | DON'T COVER IT YET. |
| Duration | 28.80 s (voice 0.40 to 26.00 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R123_honeycombing_michael.mp4` (13.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.66 | Shuttering's off, and you see a rough patch full of holes? Don't cover it yet. |
| L02 | 5.01 | 9.86 | It's called honeycombing. The stones show, because the paste didn't fill around them. |
| L03 | 10.26 | 14.68 | Some patches are only on the surface. Some go deeper, near the steel. |
| L04 | 15.13 | 18.05 | Take a photo, mark the spot, and leave it open. |
| L05 | 18.35 | 22.89 | Let your engineer see it and decide the repair, before any plaster goes on. |
| L06 | 23.39 | 26.00 | Save this for the day the shuttering comes off. |

## 2. Caption

See `R123_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the description of honeycombing and its cause | ☐ | |
| V2 | **[VERIFY]** that the repair is the engineer's decision. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r123-honeycombing/lines.json r123-honeycombing/audio_michael r123-honeycombing/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
