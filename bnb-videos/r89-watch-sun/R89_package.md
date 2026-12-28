# R89 · "Which side gets the sun?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (R71 canvas engine): navy grid, Fraunces headline, Plex Mono labels, code-drawn plans and sections, one orange idea per scene, one slam in the hook |
| On-screen hook | WATCH THE SUN. |
| Duration | 26.83 s (voice 0.40 to 24.03 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R89_watch_sun_michael.mp4` (12.6 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.57 | Before you place the rooms, watch the sun on your plot. |
| L02 | 3.92 | 8.94 | The same room can be pleasant, or too hot, depending on which side it faces. |
| L03 | 9.34 | 13.34 | Visit in the morning and the afternoon. Note where the light falls. |
| L04 | 13.79 | 17.59 | Also note what's next door now, and what could be built there later. |
| L05 | 17.89 | 21.33 | Share your notes with your architect before rooms are placed. |
| L06 | 21.83 | 24.03 | Save this before your first plan meeting. |

## 2. Caption

See `R89_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** orientation advice. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r89-watch-sun/lines.json r89-watch-sun/audio_michael r89-watch-sun/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- No compass directions, times or temperatures are shown: the sides are only "one side" and "another side".
- The morning and afternoon plans and the shadows are illustrative, not a sun study of a real plot.
