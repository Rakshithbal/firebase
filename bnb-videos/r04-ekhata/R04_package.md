# R04 · Paper Trail · "E-khata: see it before you pay a token": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · The Honest Builder's Guide · Hubballi-Dharwad |
| Format | Instagram reel, vertical 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Series | PAPER TRAIL (the documents to see before money moves) |
| Title | **E-khata: see it before you pay a token** |
| Style | "Document board" (style sample 01, same look as R12): one continuous camera over a cork desk of SAMPLE papers, cinematic-film engine (Skia) |
| Duration | **29.53 s** (VO 0.40 s to 26.73 s, then BNB logo end card 26.85 s to 29.53 s) |
| Voice | AI voice, Kokoro `am_michael` (speed 1.0), `audio_michael/narration.wav` placed from t=0; word times in `timing_michael.json` are estimated by word length |
| Master file | `out/R04_ekhata_michael.mp4` · -14.1 LUFS integrated, -1.9 dBTP true peak (measured on the MP4) |
| Contact sheet | `out/R04_contact.png` (15 frames) |
| Status | **Blocked until an advocate signs Section 8.** |

## 1. Hook (approved, verbatim)

L01 "Don't pay a single rupee of token until you've seen this paper." On screen from frame 0: **NOT ONE RUPEE.** (dark bar) / **NOT YET.** (orange bar). Frame 0 also shows a TOKEN envelope (no amount) mid-handover from one hand icon to another, with a paper-slide sound under it; the E-KHATA sheet slides up from below (0.05 s) and lands at 0.60 s (the film's one slam: paper slap, music hit, small camera shake) and the envelope stops and pulls back.

## 2. Script (locked, `lines.json`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.400 | 4.320 | Don't pay a single rupee of token until you've seen this paper. |
| L02 | 4.670 | 6.982 | The e-khata. Here's what to check on it. |
| L03 | 7.382 | 11.984 | Check the owner's name, property details and measurements against your agreement. |
| L04 | 12.434 | 16.572 | If the name isn't the person taking your money, stop and ask why. |
| L05 | 16.872 | 20.157 | Take a copy to your advocate before any money moves. |
| L06 | 20.657 | 24.389 | General guidance. Your advocate confirms what applies. |
| L07 | 24.739 | 26.734 | Save this before you pay a token. |

## 3. Beat table (one continuous camera, no cuts)

| Beat | Time (s) | Visual | On-screen text | Orange idea |
|---|---|---|---|---|
| Hook | 0.0 to 4.4 | Envelope between two flat hand icons; E-KHATA sheet slides up and slams down at 0.60; red pen underline under the title on "paper" (3.9) | NOT ONE RUPEE. · NOT YET. · TOKEN · E-KHATA (SAMPLE) | NOT YET. |
| The e-khata | 4.4 to 7.2 | Push-in to the sheet centred; hook items fade out as the camera moves | E-KHATA · (SAMPLE) · PROPERTY RECORD · SAMPLE FORMAT · OWNER NAME · PROPERTY DETAILS · MEASUREMENTS · PROPERTY ID · REMARKS · SIGNATURE · round SAMPLE ink stamp · FOR ILLUSTRATION ONLY · NOT A REAL RECORD | none |
| Three fields | 7.1 to 12.0 | AGREEMENT FOR SALE drops beside it, rows at the same height. Yellow highlighter on OWNER NAME (7.9), PROPERTY DETAILS (8.6), MEASUREMENTS (9.8) on the e-khata, then the matching agreement row, each with a green tick; underline under AGREEMENT on "agreement" | SELLER : SAMPLE OWNER · PROPERTY : SAMPLE SITE, SAMPLE AREA · MEASUREMENTS : E-W ___ x N-S ___ | none |
| Name mismatch | 12.0 to 16.6 | Slip "OWNER NAME / SAMPLE OWNER" (highlighted on "name") over slip with a hand icon "PERSON TAKING YOUR MONEY / A DIFFERENT NAME"; big orange ≠ drawn on "isn't" (13.2); red bar wipes in on "stop" (15.4), no stamp, no shake | ON THE E-KHATA · TAKING YOUR TOKEN · ≠ · STOP. ASK WHY. | ≠ |
| Copy → advocate → pay | 16.6 to 20.2 | Small e-khata COPY drops on "copy", ink arrow to a kraft YOUR ADVOCATE card (scale + briefcase glyphs) on "advocate" with an orange underline, arrow to a TOKEN envelope; THEN PAY wipes in on "moves" | COPY · YOUR ADVOCATE · CHECKS THE COPY FIRST · TOKEN · THEN PAY | ADVOCATE underline |
| Calm card | 20.2 to 24.4 | Ruled index card types on, kit drops out of the music | PLEASE NOTE · GENERAL GUIDANCE. YOUR ADVOCATE CONFIRMS WHAT APPLIES. | none |
| Save | 24.3 to 26.8 | Yellow note; orange bookmark ribbon slides over its top edge on "Save" | SAVE THIS BEFORE YOU PAY A TOKEN | bookmark |
| End card | 26.85 to 29.53 | Camera pulls back, dark wash, BNB logo | BNB logo · PAPER TRAIL · SAVE BEFORE YOU PAY A TOKEN | rule under logo |

Throughout (not on the end card): top-left series bar **PAPER TRAIL · E-KHATA** with "Sample documents for illustration - not real records", BNB mark top right (x 900, y 150), typed paper-strip captions centred at y≈1470 (about 1410 to 1530) with the spoken word in yellow. Content sits in y 230 to 1340. Each finished scene fades out once the camera has left it, so held frames show only the current scene; the end card is a fully opaque dark background (#1A1410) with only the logo and tagline.

## 4. Cover pick

| # | Cover text (max 6 words) | Frame |
|---|---|---|
| **1, PICK** | **NOT ONE RUPEE. NOT YET.** | ≈2.5 s: headline, envelope between the hands, E-KHATA sheet below (already on screen, no extra text needed) |
| 2 | CHECK THESE 3 BEFORE THE TOKEN | ≈10.8 s (e-khata + agreement with three ticks). Note: contains a numeral; use "CHECK THESE BEFORE THE TOKEN" if the no-numbers rule applies to covers too. |

**Alt text:** "Animated reel over a desk of sample papers. Labels read 'Not one rupee. Not yet.' above a token envelope passing between two hand icons, as a sample e-khata slides in. Its owner name, property details and measurements are highlighted and ticked against a sample sale agreement. An orange not-equal sign sits between 'Owner name' and 'Person taking your money', then 'Stop. Ask why.' A copy goes to a 'Your advocate' card, then 'Then pay'. A note reads 'General guidance. Your advocate confirms what applies.' Ends on the BuyNBuild logo."

## 5. Editor notes

- Files: `scene.py` (world, items, camera keys), `render.py` (overlay: series bar, watermark, captions, end card; 3 workers pipe raw frames straight into ffmpeg, so no JPEG frame folder is written), `audio/make_audio.py` (music + foley + master), `audio/timing.json` (engine copy of `timing_michael.json`, total = voice end + 2.8 s), `build.sh` (full rebuild). `assets/` and `fonts/` are symlinks to `style-samples/01-document-board/`.
- Built from R12 (copied, R12 untouched). Engine: `/home/user/firebase/.claude/skills/cinematic-film/scripts/engine.py`; skia-python venv in the session scratchpad (`VENV=` in build.sh; recreate with `pip install skia-python numpy pillow` if gone).
- Every document is drawn in code with placeholder values only (SAMPLE OWNER, SAMPLE SITE, SAMPLE AREA, blank measurement and ID lines). No government format, emblem, office, real name, survey/khata number, date, amount or price.

## 6. Sound

- Music: original, synthesized: R12's briefing-room ensemble (walking bass, brushed kit, wood block, mallet comp) re-voiced Em7 Cmaj7 Am7 Bm7 at 96 BPM; bar 1 downbeat sits on the slam (0.60 s) with a mallet/bass hit; kit drops out from L06; resolve chord on "Save this".
- Foley (synthesized from the film's cues): long paper slide from 0.0 s into the slam, paper drops, pen scribbles, highlighter squeaks, ticks, tag swishes, camera whooshes, bookmark thup. No rubber stamp in this film.
- Mix: voice HPF + 2.5:1 compression; music -12 LU under voice, ducked 9 dB under speech; SFX -14 LU; limiter, then two-pass ffmpeg loudnorm (I -14, TP -2.0, linear). WAV -14.0 LUFS / -2.0 dBTP; **MP4 -14.1 LUFS / -1.9 dBTP**.
- Captions are burned in (turn Instagram auto-captions off).

## 7. Caption

Paste-ready Instagram (20 hashtags) and Facebook (4 hashtags, comment question) copy: `R04_caption.txt`. Comment-reply rule: for "where do I get the e-khata?" / "is a B-khata OK?" questions, answer "Good question. That depends on the property, so ask your advocate which documents apply to yours." Never give an office, fee, timeline or status opinion in comments.

## 8. Reviewer checklist (advocate gate)

**Rule:** do not publish until a practising advocate (Karnataka) has ticked every line. Education only: "General guidance. Your advocate confirms what applies." is voiced (L06), on screen, and in both captions.

| # | Statement as voiced / shown | Where | OK? | Note |
|---|---|---|---|---|
| F1 | [VERIFY] The e-khata is the paper to see before paying a token on a site/property in Hubballi-Dharwad (HDMC area) / Karnataka. | L01, L02 | ☐ | Advocate to confirm that "e-khata" is the right name for the property record a buyer should ask for in Hubballi-Dharwad (urban local body / HDMC) and whether rural (gram panchayat, e.g. e-swathu) or other records apply instead for some properties. Is it fair to call it "this paper" (singular) when other documents (title deeds, EC etc.) also matter? |
| F2 | [VERIFY] What an e-khata is: a property record of the urban local body showing the owner and property details. The sheet shown is a generic mock, not the real format. | L02 · E-KHATA sheet | ☐ | Confirm the reel does not imply the e-khata proves title. Is a caveat ("it is not a title document") needed in the caption? |
| F3 | [VERIFY] The fields to match against the agreement: owner's name, property details, measurements. | L03 · highlights + ticks | ☐ | Are these the right three for a buyer? Should the property ID / khata number or boundaries be mentioned instead of / as well as measurements? |
| F4 | [VERIFY] If the name on the e-khata isn't the person taking your money, stop and ask why. | L04 · ≠ · STOP. ASK WHY. | ☐ | Advocate to confirm the advice is safe and not alarmist (e.g. legitimate cases: power-of-attorney holder, heirs after death, joint owners, recent purchase not yet mutated). The reel only says "ask why", not "walk away". OK? |
| F5 | Take a copy to your advocate before any money moves. | L05 | ☐ | |
| F6 | General guidance; your advocate confirms what applies. | L06 card + caption | ☐ | |
| F7 | All documents are clearly marked SAMPLE / FOR ILLUSTRATION ONLY; no real government format, emblem, seal, office, name or number. The round ink stamp reads only "SAMPLE". | All | ☐ | |
| F8 | No numbers, amounts, survey numbers, names or prices on screen or in the VO. | All | ☐ | (Cover option 2 contains "3": see Section 4.) |
| F9 | No faces (hands are flat icons), no logos except BNB, nothing about what BNB sells; tone protects, blames nobody (sellers, brokers, officials). | All | ☐ | |

**Sign-off:** Advocate name ____________ · Date ____________ · Changes required ____________

## 9. Credits

Script: BNB content team (locked hook). Voice: Kokoro TTS `am_michael` (offline). Visuals: code-drawn with the cinematic-film engine (skia-python), cork/paper textures and fonts from style sample 01. Music and SFX: original, synthesized in numpy/scipy. Logo: BUYNBUILD brand files.
