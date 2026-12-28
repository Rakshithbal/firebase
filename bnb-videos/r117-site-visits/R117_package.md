# R117 · "How often should I visit my site?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | VISIT BEFORE IT'S COVERED. |
| Duration | 29.32 s (voice 0.40 to 26.52 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R117_site_visits_michael.mp4` (22.4 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.25 | "How often should I visit my site?" It's less about how often, more about when. |
| L02 | 5.60 | 9.56 | The visits that matter most are just before something gets covered. |
| L03 | 9.96 | 15.06 | Before a pour, before plaster, before tiles, before the false ceiling closes. |
| L04 | 15.51 | 19.57 | Ask your contractor to tell you a day ahead, and go with your engineer. |
| L05 | 19.87 | 22.94 | Take photos, and note questions in one notebook. |
| L06 | 23.44 | 26.52 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R117_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r117-site-visits/lines.json r117-site-visits/audio_michael r117-site-visits/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- No visit count or frequency is shown.
- The phone message "Slab steel is ready. Pour is tomorrow." is our example of "a day ahead".
- The slab, wall, floor and ceiling drawings are simplified.
- The full hook only reads once the stamp lands, about 5 s in.
- Ends on "Comment it" as scripted, so there is no save card.
- Checked from the contact sheet and stills; loudness was measured, but nobody has listened to the audio.
