# R70 · "Make a snag list before you take the keys": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia, cinematic-film engine): cork-desk hook with house keys, a SNAG LIST clipboard slams on the word pen, then a dark desk with a walked room plan, a door-window-tap-switch test sheet that works on each word, a snag photo album and a sample list signed with dates |
| On-screen hook | LIST IT BEFORE THE KEYS. |
| Duration | 26.05 s (voice 0.40 to 23.25 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R70_snag_list_michael.mp4` (43.3 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.51 | Before you take the keys, take a pen. |
| L02 | 2.86 | 6.89 | Walk every room and write down what isn't finished or doesn't work. |
| L03 | 7.29 | 12.00 | Open every door and window. Run every tap. Switch on every point. |
| L04 | 12.45 | 16.94 | Look at tiles, paint, joints and drains. Take photos as you go. |
| L05 | 17.24 | 21.11 | Agree with your contractor what gets fixed, and by when, in writing. |
| L06 | 21.61 | 23.25 | Save this for handover day. |

## 2. Caption

See `R70_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r70-snag-list/lines.json r70-snag-list/audio_michael r70-snag-list/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 26.05 s (target: voice end 23.25 + 2.8 = 26.05; script guide ~27 s) · 781 frames (26.05 x 30 = 781.5) · 1080x1920, 30 fps, H.264 + AAC
- Loudness -14.05 LUFS · true peak -1.87 dBTP
- Notes: checked on stills and the contact sheet; I have not listened to the audio. The script has no [VERIFY] items.
- The sample snags (bath tile, bedroom switch, kitchen paint, utility drain) are my illustrations, not script text; both lists are marked SAMPLE. The date boxes say DATE, with no real dates.
