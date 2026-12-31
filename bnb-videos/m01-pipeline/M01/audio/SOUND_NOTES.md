# M01 sound notes: SFX kit and final mix

M01 "How to build a house in Karnataka: plot to keys", 9 parts. All files live on the PC (desktop-bjldh1s).

| What | Where |
|---|---|
| Kit generator | `M01\audio\make_sfx.py` → `M01\audio\sfx\*.wav` + `sfx\kit.json` |
| Mixer (one part) | `M01\audio\make_final_mix.py N` |
| Shared DSP | `M01\audio\mixlib.py` (filters, BS.1770 loudness, true-peak limiter, ffmpeg I/O) |
| Outputs | `bnb-kit-y10\bnb-videos\m01\partN\audio_final.m4a` + `cues_final.json` (next to `audio_full.m4a`, which is never touched) |
| Preview | `M01\audio\preview_part1_60s.mp4` (first 60 s of `M01_part1_table.mp4` with `audio_final`; x264 CRF 20, about 230 MB because the table render is very detailed) |
| Helpers | `M01\audio\_work\parse_test.py N…` (dry-run the cue parser), `_work\summary.py` (per-part table), `_work\probe.py` |

## Important: what `audio_full.m4a` already contains
`audio_full.m4a` is **not** a dry narration. It is the output of `m01\make_audio.py`: the Kokoro VO (am_michael), a pad bed (Dmaj9 / Bm / G / A, 84 bpm, one chord every 2 bars, soft pluck pulse), whooshes at each segment start (s0 − 0.3 s) and an end sting, mastered to about −14 LUFS. You can measure it: the lead-in hold sits at about −29 dBFS RMS and the gaps between lines at about −35 dBFS, and the stereo side signal is about −35 dBFS. The dry VO stems (`partN\vo\*.wav`) are not on the PC.

What this changes in the mix:
- The new music bed (`pad_act1..3`) uses **the same chord grid** (same chords and tempo, starting at t = 0), so it adds colour rather than clashing. It sits about 5–6 dB under the existing bed, at −33 LUFS before ducking, then is ducked 6 dB under the voice.
- There are no extra whooshes at segment starts, because the old ones are already there.
- Once a dry voice exists (for example the ElevenLabs re-voice), run with `--dry`. The act pad then becomes the whole bed, at −27 LUFS before ducking (see "Re-voicing" below).

## The kit (48 kHz, 24-bit WAV, `M01\audio\sfx\`)
All of it is synthesised (numpy/scipy, seed 2026, so re-runs give the same files) and in D major, except for two CC0 recordings.

| File | Use |
|---|---|
| `ui_tick_1..3` | chips, labels, leader lines (3 variants, picked at random) |
| `ui_pop_1..2` | cards and chips appearing |
| `ui_highlight` | `env.ring` highlights (airy shimmer) |
| `ui_stamp` | stamps (felt thud + paper slap) |
| `ui_land` | numbers landing (soft low "thup" + tick + D shimmer) |
| `ui_snap_1..2` | 3D pieces snapping in (very low) |
| `whoosh_soft`, `whoosh_transition` | camera glides (only the big ones) |
| `mistake_buzz` | red: crosses, red chips and labels, red rings. A soft low two-note drop, low-passed at 1.1 kHz |
| `fix_chime` | teal: ticks, teal chips, teal rings (A5 → D6 bell) |
| `whoosh_in`, `riser_4s`, `impact_soft` | opener: whoosh at 0 s, riser into the dissolve, soft impact plus D bloom at `open` |
| `dissolve_tone` | Dadd9 tone at the end of each 6 s segment shot |
| `room_tone` | very low room tone under the table sections |
| `amb_wind`, `amb_traffic_far`, `amb_birds_synth`, `amb_tools_far`, `amb_rain_light` | synthesised site ambience loops (60 s, seamless) |
| `amb_cc0_birds_day` | CC0: `assets\audio\ambience\india_chennai_museum_grounds.ogg` (Ben Dalton, CC0 1.0), 30–94 s |
| `amb_cc0_birds_dusk` | CC0: `india_hyderabad_birds_roosting.ogg` (Ben Dalton, CC0 1.0), 2–56 s |
| `pad_act1/2/3` | music bed, 45.714 s loops (2 cycles of the chord grid): act 1 warm low strings, act 2 airy open fifths, act 3 warm pad with sparse soft bells |

The licences come from `assets\audio\_tools\sources.json` (`assets\CREDITS.md` lists only the Blender assets). The Public Domain Mark recordings in that folder (Kolkata, Delhi, Munnar, Krakow, Poznan, concrete mixer, rain) are **not used**, because the brief allowed CC0 only. The ambience loops are saved at −30 LUFS. The one-shots are peak-normalised to −1 dBFS, and the mixer sets their levels.

## How a part is mixed (`make_final_mix.py`)
1. **Cues from the chapters** (`kit3d\m01\chapters\sNN.js`). The script parses the JS for `env.ring`, `env.tick`, `env.cross`, `env.chip`, leaders (`L(` / `env.leader`), `pop(`, stamp and count lines, and camera keys `K(`/`KT(`. It resolves `at('S02_5','word')`, `tl.start/end/word` and the named time variables against `timing.json`, using the same word matching as `full.js`. Classes: red → mistake, teal → fix, text with digits/₹/% → land, ring → highlight, chip → pop, leader → tick, `pop()` → snap (stamp on stamp lines), and a big camera move (Δdist ≥ 8, Δyaw ≥ 10°, Δdx ≥ 3) → whoosh in the middle of the glide. Thinning: near-duplicates within 0.25 s are merged, keeping the higher priority (mistake > fix > stamp > land > highlight > pop > tick > snap > whoosh). Then per-type minimum gaps apply (mistake/fix 2 s, highlight 1.2 s, stamp 0.8 s, land 0.7 s, pop 0.6 s, tick 0.5 s, snap 1.2 s, whoosh 5 s) plus a 0.3 s global gap. No UI cues are placed inside the opener, inside the segment shots or after the end card. The result is about 75–140 cues per part, roughly one every 4–7 s.
2. **Opener** (0 → `timing.open`: 12 s in part 1, 10 s in parts 2–9): a per-part ambience preset fades in over 1.6 s and fades out from `open` to `open` + 2.6 s. `whoosh_in` plays at 0 s, `riser_4s` ends at `open`, `impact_soft` hits at `open` − 0.02 s, and the act pad is lifted 4 dB.
   Presets: p1 dawn wind + birds · p2 breeze, faint tools · p3 birds, traffic · p4 site setup, tools · p5 tools, wind · p6 rain rolls in · p7 brick shell, tools, traffic · p8 golden-hour birds · p9 dusk roosting birds (CC0).
3. **Segment shots** (every segment start after the first in the part; the opener covers the first): the ambience swells in from s0 − 1.4 s, holds through the 6 s shot (ducked under the voice) and fades out by s0 + 7.6 s. `dissolve_tone` plays at s0 + 6 s.
4. **Music**: the act pad (parts 1–3 use act 1, 4–6 act 2, 7–9 act 3) is tiled from t = 0 on the 84 bpm grid. It fades in over 2 s and fades out over 2.2 s after the end card.
5. **Ducking**: the voice gate comes from the `timing.json` line times (gaps under 0.45 s are bridged, 50 ms attack, 500 ms release). Duck depths: sfx 3 dB, ambience 9 dB, music 6 dB.
6. **Master**: gain to −14 LUFS, then a 4× oversampled look-ahead limiter at −2 dBTP (0.5–1.1 dB of gain reduction, only on rare peaks), then ffmpeg `loudnorm` two-pass in **linear** mode (I −14, TP −1.5) to a WAV, trimmed to exactly the container duration of `audio_full.m4a`, then AAC 256k at 48 kHz. The WAV step matters: running loudnorm inside the AAC encode writes a wrong MP4 edit-list duration (+50 ms).
7. **Checks** (written into `cues_final.json` → `checks`): container duration and decoded sample count against `audio_full.m4a`, I and TP measured on the final m4a (ebur128 with true peak). It retries with a lower TP target if TP > −1.0.

## Levels
Before mastering. The master moved everything by only +0.10 to +0.14 dB.

| Layer | Level |
|---|---|
| tick / pop / highlight | peak −28 / −27 / −29 dBFS |
| stamp / land | peak −24 dBFS |
| snap / camera whoosh | peak −33 dBFS |
| mistake / fix | peak −27 dBFS |
| whoosh_in / riser / impact / dissolve | peak −26 / −22 / −18 / −28 dBFS |
| opener ambience | main layer −29 LUFS, others 2–14 dB lower |
| segment-shot ambience | main layer −31 LUFS (−40 under the voice) |
| act pad | −33 LUFS (−39 under the voice), +4 dB in the opener; `--dry`: −27 LUFS |
| room tone | −54 LUFS |

## Results (all 9 parts, final m4a)
"Band" is 300–3400 Hz. "Added" means all new layers after ducking. "Voiced" means voiced speech frames.

| Part | Duration (s) | Δ vs audio_full | LUFS I | True peak | loudnorm | Cues | Narration − added, speech band | Voiced frames where narration leads by ≥ 10 dB | UI cue below local voice (median / min) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 566.25 | 0.0 ms, same samples | −14.0 | −1.7 dBTP | linear | 145 | 24.9 dB | 93.8 % | 30.8 / 19.2 dB |
| 2 | 569.96 | 0.0 ms | −14.0 | −1.8 | linear | 118 | 24.9 dB | 92.5 % | 28.3 / 10.9 dB |
| 3 | 577.31 | 0.0 ms | −14.0 | −1.8 | linear | 106 | 25.0 dB | 92.9 % | 27.7 / 11.8 dB |
| 4 | 547.38 | 0.0 ms | −14.0 | −1.8 | linear | 80 | 24.2 dB | 90.1 % | 30.3 / 20.6 dB |
| 5 | 549.88 | 0.0 ms | −14.0 | −1.8 | linear | 136 | 24.1 dB | 90.6 % | 30.4 / 20.5 dB |
| 6 | 578.16 | 0.0 ms | −14.0 | −1.6 | linear | 128 | 24.1 dB | 90.4 % | 31.4 / 21.7 dB |
| 7 | 553.82 | 0.0 ms | −14.0 | −1.8 | linear | 142 | 24.7 dB | 91.2 % | 29.0 / 20.2 dB |
| 8 | 543.28 | 0.0 ms | −14.0 | −1.7 | linear | 133 | 24.8 dB | 92.3 % | 29.0 / 20.8 dB |
| 9 | 551.03 | 0.0 ms | −14.0 | −1.8 | linear | 128 | 24.7 dB | 90.4 % | 33.2 / 21.4 dB |

In every part the bus loudness before mastering is about: narration track −14.1 LUFS, all added layers about −36 LUFS, sfx bus −41 LUFS, ambience −32 LUFS (only where it plays), music −38 LUFS. In the opener (no voice) the added layers sit at about −25 LUFS, against about −27 LUFS for the original lead-in bed. The lowest UI margins (about 11 dB, parts 2–3) are lands or stamps that fall in a pause, not on speech.

## Re-running
In Git Bash on the PC, CPU only, about 2.5–3 min per part:
```
cd /f/Users/Dell-PC/Downloads/Desktop/bnb/M01/audio
python make_sfx.py                 # only when the kit changes (~75 s)
python make_final_mix.py 1         # one part; repeat for 2..9 (one command each, < 10 min)
python _work/summary.py            # table of all parts from cues_final.json
python _work/parse_test.py 1 2     # dry run: which cues the chapters produce
```
To tweak the mix, edit `PEAK`, `AMB_OPEN`, `AMB_SEG`, `MUSIC_BED`, `DUCK`, `MINGAP` or `PRESET` at the top of `make_final_mix.py`. Every placed sound is listed in `cues_final.json` (time, file, gain, pan, source `sNN.js:line`), so you can also hand-edit the timing in an editor.

Preview again:
```
ffmpeg -y -i ../M01_part1_table.mp4 -i ../../bnb-kit-y10/bnb-videos/m01/part1/audio_final.m4a -map 0:v:0 -map 1:a:0 -t 60 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 256k preview_part1_60s.mp4
```
When assembling a part, use `audio_final.m4a` in place of the table file's audio for the whole part, offset 0. The opener and segment shots go over the picture only.

## Re-voicing (planned ElevenLabs voice)
1. Generate one WAV per line (`partN\lines.json` ids) and put them in `partN\vo\`.
2. Rebuild `timing.json` with the new durations. The logic is in `m01\make_vo.py` after the Kokoro call: `open` lead-in, 1.4 s between segments, 0.32 s between lines, words spread by length. Better still, use real word times from a forced aligner or ElevenLabs timestamps, so the cues land on the word.
3. Lay the lines into a **dry** narration WAV at each line's `wavStart` (as `vo()` does in `make_audio.py`). Optionally use `hp` 70 Hz plus the light `compress_voice` from `m01\dsp.py`.
4. Re-render the table scenes with the new `timing.json`. Every on-screen event, and so every SFX cue, follows the words.
5. Mix: `python make_final_mix.py N --narration path\to\partN_vo_dry.wav --dry --out audio_final.m4a`.
   `--dry` raises the act pad to a full bed (−27 LUFS before ducking). Without `--dry`, the script assumes the narration already has a bed, as `audio_full.m4a` does today. Check the `checks` / `analysis` blocks in `cues_final.json` afterwards.
   Duration then follows the new narration file. The output always matches the container duration of whatever `--narration` you pass.

## Open points
- **Opener lengths**: the mix follows `timing.json` `open` (part 1 12 s, parts 2–9 10 s). `bnb-videos\blender\README.md` lists part 1 as 10 s and parts 4, 7 and 9 as 12 s. If the rendered openers differ from `open`, either fix `timing.json` or move the riser and impact (both are tied to `open`).
- **First segment of each part**: the opener counts as its cinematic shot, so there is no extra 6 s shot sound at s0 = `open`. If a 6 s shot is also cut in there, add one entry to the segment-shot loop (`if k == 0: continue`).
- **Camera keys**: chapters S10 and S26–S28 define their camera keys in a form the regex parser does not read, so they get no camera whooshes. Their UI cues are parsed normally.
