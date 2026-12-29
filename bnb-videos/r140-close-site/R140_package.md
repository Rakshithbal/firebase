# R140 · "Close the site before you leave it": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono labels, code-drawn sections, plans and elevations, one orange idea per scene, one slam in the hook |
| On-screen hook | CLOSE IT EVERY EVENING. |
| Duration | 25.02 s (voice 0.40 to 22.22 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R140_close-site_michael.mp4` (11.3 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.87 | Work's over for the day. Walk your site once before you leave. |
| L02 | 4.22 | 8.55 | Look for open pits, an uncovered sump, and stairs with no railing. |
| L03 | 8.95 | 11.86 | Children and animals can wander in after dark. |
| L04 | 12.31 | 15.82 | Ask for strong covers, a barrier at the edges, and a light. |
| L05 | 16.12 | 19.82 | Agree with your contractor who closes the site every evening. |
| L06 | 20.32 | 22.22 | Save this for your next site visit. |

## 2. Caption

See `R140_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that these are fair basic site-safety points. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r140-close-site/lines.json r140-close-site/audio_michael r140-close-site/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
