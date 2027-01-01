# R226 · "Who brings the mixer?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia cinematic-film engine): cork desk hook with a code-drawn mixer, four machine cards, a stopped site, a blank list of tools, one orange plate slam |
| On-screen hook | WHOSE TOOLS? |
| Duration | 26.57 s (voice 0.40 to 23.77 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R226_who_brings_mixer_michael.mp4` (44.4 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.71 | Your quote says "labour only". So who brings the mixer? |
| L02 | 4.06 | 9.07 | The work needs machines too. A mixer, a vibrator, a tile cutter, a pump. |
| L03 | 9.47 | 13.07 | If the quote doesn't say whose they are, the rent may come to you. |
| L04 | 13.52 | 16.65 | And if one stops in the middle of the work, who repairs it? |
| L05 | 16.95 | 21.09 | Ask for a list of tools. Who brings it, who runs it, who repairs it. |
| L06 | 21.59 | 23.77 | Save this before you sign a labour quote. |

## 2. Caption

See `R226_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r226-who-brings-mixer/lines.json r226-who-brings-mixer/audio_michael r226-who-brings-mixer/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
