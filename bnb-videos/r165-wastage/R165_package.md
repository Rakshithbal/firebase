# R165 · "Wastage in your quote: fair or not?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia, cinematic-film engine): corkboard hook, taped sample papers and code-drawn site objects, typed captions, one orange idea per scene, one slam |
| On-screen hook | WASTAGE: HOW MUCH? |
| Duration | 26.70 s (voice 0.40 to 23.91 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R165_wastage_michael.mp4` (44.5 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.75 | See "wastage" in your quote? It isn't always a trick. |
| L02 | 4.10 | 7.99 | Tiles get cut, steel leaves offcuts, and some sand gets lost. |
| L03 | 8.38 | 11.36 | What matters is how much, and on which material. |
| L04 | 11.81 | 16.98 | Ask if it's already inside the quantity, or added on top. It shouldn't be both. |
| L05 | 17.28 | 21.55 | Ask your engineer if it looks right, and agree who keeps the leftovers. |
| L06 | 22.05 | 23.91 | Save this before you sign a quote. |

## 2. Caption

See `R165_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that some wastage is normal and should be counted once. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r165-wastage/lines.json r165-wastage/audio_michael r165-wastage/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
