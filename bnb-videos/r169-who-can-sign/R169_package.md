# R169 · "The seller isn't the owner?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia, cinematic-film engine): corkboard hook, taped sample papers and code-drawn site objects, typed captions, one orange idea per scene, one slam |
| On-screen hook | WHO CAN SIGN? |
| Duration | 25.43 s (voice 0.40 to 22.64 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R169_who_can_sign_michael.mp4` (42.2 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.58 | The person selling the plot isn't the owner? Pause here. |
| L02 | 3.92 | 7.33 | They may be signing for the owner, through a power of attorney. |
| L03 | 7.73 | 12.50 | That can be genuine. But the paper has to allow this sale, and still be valid. |
| L04 | 12.95 | 17.04 | Ask to see the original, and speak to the owner yourself if you can. |
| L05 | 17.34 | 20.27 | Let your advocate check it before any money moves. |
| L06 | 20.77 | 22.64 | Save this before you buy a plot. |

## 2. Caption

See `R169_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the wording on power of attorney, what it must allow, and validity. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r169-who-can-sign/lines.json r169-who-can-sign/audio_michael r169-who-can-sign/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
