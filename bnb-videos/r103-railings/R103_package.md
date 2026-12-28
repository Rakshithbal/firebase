# R103 · "Railings: check them like a child would": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Manual + 3D teardown: hook card with a 3D stair and landing railing, 4-panel manual page with live 3D balcony panels, one orange idea per scene, one slam |
| On-screen hook | CHILD-SAFE? |
| Duration | 25.19 s (voice 0.40 to 22.39 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R103_railings_michael.mp4` (3.8 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer, local authority) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.46 | Look at your staircase and balcony railing the way a child would. |
| L02 | 4.81 | 9.43 | Can a small child squeeze through the gaps, or climb the bars like a ladder? |
| L03 | 9.83 | 11.91 | Is it high enough, and firm when you push it? |
| L04 | 12.37 | 16.00 | A railing is a safety part, not just a design choice. |
| L05 | 16.30 | 19.81 | Ask your engineer to check the height and gaps before it's fixed. |
| L06 | 20.31 | 22.39 | Save this before you choose a railing. |

## 2. Caption

See `R103_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer, local authority)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** railing height and gap guidance. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r103-railings/lines.json r103-railings/audio_michael r103-railings/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- No height, gap, bar count or rule is stated or shown. HEIGHT and GAPS appear as "?" with "engineer confirms". The reviewer (engineer, local authority) should confirm the actual requirements for the site.
- The horizontal-bar railing is drawn on purpose as the thing to question. It is not a recommended design, and no tick is placed on any railing.
- A toy ball stands in for the child: it rolls out under the lowest bar. It is not a test-ball size.
- The wording on the hook card ("LOOK AT YOUR RAILING.") and the small panel labels is ours; the script's on-screen hook is CHILD-SAFE?
