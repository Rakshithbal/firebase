# R59 · "30x50 plot: room for a rental floor?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11/R24 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, plan drawings with no room sizes, sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | RENTAL FLOOR? DECIDE NOW. |
| Duration | 33.17 s (voice 0.40 to 30.37 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R59_30x50_rental_michael.mp4` (15.0 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (local authority) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.30 | A thirty by fifty plot. Is there room for a rental floor? |
| L02 | 4.65 | 8.07 | It depends on the rules for your plot, and on your design. |
| L03 | 8.47 | 13.03 | A rental floor needs its own entry, so tenants don't walk through your home. |
| L04 | 13.48 | 17.89 | Plan separate water and electricity connections early, if they're allowed. |
| L05 | 18.20 | 22.05 | And the structure must be designed for the extra floor from day one. |
| L06 | 22.55 | 27.79 | Check floor and setback rules with your local authority, and plan it with your engineer. |
| L07 | 28.14 | 30.37 | Save this if you're thinking of renting. |

## 2. Caption

See `R59_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (local authority)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** floor rules and separate connections | ☐ | |
| V2 | **[VERIFY]** (engineer) structural design for an extra floor. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r59-30x50-rental/lines.json r59-30x50-rental/audio_michael r59-30x50-rental/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
