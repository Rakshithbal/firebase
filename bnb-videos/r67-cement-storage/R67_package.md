# R67 · "Cement bags hate the floor": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine): squared pad, felt-marker drawing over a faint pencil under-drawing, cement bags on a damp floor then on a raised platform, page flips, one orange idea per page, one rubber-stamp slam (OFF THE FLOOR. on the word tonight) |
| On-screen hook | OFF THE FLOOR. |
| Duration | 25.05 s (voice 0.40 to 22.25 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R67_cement_storage_michael.mp4` (20.7 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.42 | Where are your cement bags stored tonight? |
| L02 | 2.77 | 7.77 | Cement can pick up moisture from a damp floor or wall, and start to form lumps. |
| L03 | 8.17 | 12.96 | Keep bags off the floor on a raised platform, away from walls, and covered. |
| L04 | 13.41 | 15.17 | Use the older bags first. |
| L05 | 15.47 | 20.06 | If a bag has hard lumps, show your engineer before it goes in the mix. |
| L06 | 20.56 | 22.25 | Save this for delivery day. |

## 2. Caption

See `R67_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** storage advice | ☐ | |
| V2 | **[VERIFY]** that lumpy cement should be checked before use. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r67-cement-storage/lines.json r67-cement-storage/audio_michael r67-cement-storage/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- 25.05 s (target: voice end 22.25 + 2.8 = 25.05) · 751 frames (25.05 x 30 = 751.5) · 1080x1920, 30 fps, H.264 + AAC · -14.0 LUFS · peak -1.8 dBFS
- Frame 0 headline is "Where are your cement bags?"; the script's on-screen hook OFF THE FLOOR. arrives as the slam stamp at 2.1 s.
- The hook page is held about 0.4 s into L02 so the stamp stays readable for about a second.
- The bags say only "CEMENT", no brand. No stack height, wall distance or shelf life is stated; the number of bags drawn means nothing.
- During page flips the old page's headline passes behind the fixed header for a few frames, as in every notebook reel (shared engine).
- I checked stills and the contact sheet. I did not listen to the audio; loudness and peak are measured only.
- Word times are estimated, not forced-aligned.
- Engineer still has to confirm the storage advice and that lumpy cement should be checked before use ([VERIFY]).
