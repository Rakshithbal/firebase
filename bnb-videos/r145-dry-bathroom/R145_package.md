# R145 · "Keep half the bathroom dry": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, navy editorial board): Section, plan, moved fixtures, glass and curtain pair, floor slope; Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam |
| On-screen hook | WET SIDE. DRY SIDE. |
| Duration | 26.19 s (voice 0.40 to 23.39 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R145_dry_bathroom_michael.mp4` (12.3 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.61 | A bathroom that's wet all day can start with the plan. |
| L02 | 3.96 | 7.69 | If the shower is near the door, everyone walks through the water. |
| L03 | 8.09 | 11.55 | Put the shower at the far end, and the basin near the door. |
| L04 | 12.00 | 15.93 | A glass partition or a curtain can keep the splash on one side. |
| L05 | 16.23 | 20.68 | Ask your architect to mark the wet side, and which way the floor slopes. |
| L06 | 21.18 | 23.39 | Save this before you plan your bathroom. |

## 2. Caption

See `R145_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r145-dry-bathroom/lines.json r145-dry-bathroom/audio_michael r145-dry-bathroom/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
