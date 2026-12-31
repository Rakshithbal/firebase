# M01 final assembly — `assemble.py`

`F:\Users\Dell-PC\Downloads\Desktop\bnb\M01\assemble.py` builds every deliverable of M01 ("How to build a house in
Karnataka — plot to keys") from the table renders, the Blender shots and the narration. Everything is CPU only
(libx264, `-threads 6` by default so the RTX render keeps its CPU). No command touches `M01_partN_table.mp4`, the
narration audio, `M01\p1..p9` or `blender.exe`. All outputs go to `M01\final\`, intermediates to `M01\final\_work\`.

```
python F:\Users\Dell-PC\Downloads\Desktop\bnb\M01\assemble.py <command>
```

| command | output | notes |
|---|---|---|
| `part N` (`--placeholders`, `--force`) | `final\M01_partN.mp4` | table + opener + 5 segment shots + audio. Chunked (60 s chunks, each its own encode, joined by the concat demuxer with stream copy; every chunk starts on an IDR). **Resumable:** stops after ~8 min and says `PARTIAL ... rerun`; rerun the same command until it prints `DONE`. |
| `test` | `final\test_part1_90s.mp4` | part 1, 0–90 s, placeholder opener `op01` + placeholder `seg_S01` (navy frames with a label and a moving orange bar), 2 chunks of 45 s, then prints a sync proof. |
| `act A` | `final\M01_actA.mp4` + `_chapters.txt` + `.srt` | parts 3A-2…3A, video stream copy, one continuous AAC track, ffmetadata chapter per segment. Act 3 gets the 20 s end-card hold. |
| `master` (`--no-faststart`) | `final\M01_master.mp4` + `M01_master_chapters.txt` + `M01_master.srt` | all 9 parts + 20 s hold of Part 9's last frame (end screens). The chapters .txt is ready to paste into the YouTube description (first line 0:00, H:MM:SS). Use `--no-faststart` if the ~18 GB faststart rewrite gets near the 10 min limit (YouTube does not need it). |
| `cuts` (`--plan`, `--replan`, `--only c02,c05`, `--parts`, `--draft`) | `final\cuts\M01_cNN.mp4` + `_description.txt`; with `--parts`: `final\parts_publish\M01_partN_yt.mp4` (+ chapters .txt, .srt) | writes `CUTS_PLAN.json` on first run (never overwritten unless `--replan`). Cuts: 2.5 s BNB intro card + segment-edge pieces + 5 s outro card, navy fades. Part publish versions = part + 20 s end hold, 5 chapters, stream copy. |
| `shorts` (`--plan`, `--replan`, `--only id1,id2`, `--max K`, `--draft`) | `final\shorts\<id>.mp4` | writes `SHORTS_PLAN.json` first. 1080×1920, whole 16:9 frame (caption bar cropped off) on a blurred background, hook on top, large word-by-word captions (Inter ExtraBold, current word orange) from `timing.json` word times. `mode: crop` (+ `crop_x`) in the plan gives a centre crop instead. |
| `check [N… | all] [--deep]` | table on screen | inputs (timing, table frames vs timing, audio_final/full + LUFS, missing opener/segment shots), table renders (A/V length, audio lag vs narration, loudness), outputs (durations, frames vs target, A–V ms, LUFS / true peak, chapters, audio lag). `--deep` adds the caption-onset sync measurement on the picture. |

`--draft` (cuts/shorts) cuts from the table renders when the part finals do not exist yet; a draft is rebuilt
automatically once the final exists (every output stores a signature of its inputs). Same for chunks: when
`audio_final.m4a` appears or a Blender shot lands, rerunning `part N` re-encodes only the affected chunks / audio.

Env: `M01_THREADS` (6) · `M01_BUDGET` seconds per run (480) · `M01_CRF` (17) · `M01_PRESET` (veryfast) ·
`M01_CHUNK` (60) · `M01_SHOT_MATRIX` (bt601 — matrix assumed for *untagged* Blender mp4s; tagged files are read from
their tags).

## Inputs it looks for

- Table: `M01\M01_part{1..9}_table.mp4`.
- Per part: `bnb-kit-y10\bnb-videos\m01\partN\timing.json`, `audio_final.m4a` (used when present) else `audio_full.m4a`
  (also looked for under `kit3d\m01\partN\`).
- Segment titles: first line of `bnb-videos\kit3d\m01\chapters\sNN.js`.
- Blender: `blender_m01\out\op01..op09.mp4`, `seg_S01..seg_S45.mp4`. Missing → skipped and listed (or placeholders
  with `--placeholders`, for tests only).
- Brand: `bnb-videos\brand\bnb_logo_white.png`, Inter (kit3d\assets, instanced to a static ExtraBold in
  `_work\fonts`), IBM Plex Mono. Colours navy `#0E2440`, orange `#EF4B06`.
- Shorts hooks: `M01\assets\shorts_beats.json` (read only).

## How the picture is put together (per part)

- **Opener** `opNN` covers frames `0 … open` (12 s part 1, 10 s parts 2–9) completely — the lead-in hold is replaced,
  the table timeline and the narration are not moved. A shorter opener holds its last frame, a longer one is trimmed.
- **Segment shot** `seg_SNN` starts on the frame of the segment start (`timing.json secs`), plays its length
  (nominally 6 s) over the table with the narration running, and its last 0.75 s dissolves (alpha fade) back to the
  table. Hard cut in (`SEG_IN` in the script to soften).
- **Colour:** the table renders are full-range JPEG YUV — part 1 is BT.601 matrix (tagged bt470bg), parts 2–3 BT.709
  (tagged bt709); measured on the orange logo (#EF4B06), both tags are right. Every input is converted from its own
  tags to BT.709 limited `yuv420p`; outputs are tagged BT.709. H.264 High, CRF 17, veryfast, GOP 2 s, AAC 256 kHz
  stereo 48 kHz, faststart.
- **Length / sync:** the part is exactly `round(timing.total × 30)` frames; the audio is padded/trimmed to exactly that
  length in PCM before encoding. Acts and master rebuild one continuous audio track from the same sources, each part
  exactly its video length, so no drift accumulates across joins.

### Part 1 frame shortfall — what it is and the fix

Part 1 render has 16 984 frames (566.133 s); its audio/timing is 566.25 s = 16 988 frames → 4 frames short. I measured
the frame offset of **every caption onset** (155 narration lines, burned-in captions) against `timing.json`: it is a
constant −1 frame from 12 s to 559 s (153 of 155 within ±1 frame; −2 only where the line start falls on a half frame) (same −1 baseline as part 2), i.e. **no frames are missing inside the part** — the
picture is in sync with the narration everywhere and the 4 frames are missing at the very end (inside the 2.8 s static
end card). Fix in `part 1`: the last frame (end card) is held 4 frames (`tpad clone`), so video = audio = 16 988
frames; nothing is retimed. Part 2 is 1 frame short (held the same way), part 3 is exact. `check` reports this for
every part, so parts 4–9 get the same treatment automatically.

## Plan files (proposals — edit, then rerun)

- `final\CUTS_PLAN.json` — 15 cuts of three consecutive segments (~5.2–5.7 min + cards), cut at segment edges
  (start = segment start, end = last narration line + 0.8 s; cross-part cuts skip the next part's opener). `publish:
  true` on 10 cuts (c02, c05, c06, c08, c09, c11–c15) and on 6 parts (1, 2, 4, 5, 6, 9) with the reasoning in
  `rationale`. Titles carry no numbers; anything that needs a fact gets `[VERIFY]`. Descriptions end with "Confirm
  with an advocate." (legal segments) / "Confirm with your engineer." (structural segments).
- `final\SHORTS_PLAN.json` — 113 shorts (30–52 s), each a run of whole narration lines inside one station; up to 4 per
  station with ≤ 35 % shared narration; hook from `shorts_beats.json` when it matches the window text (112 of 113),
  `[VERIFY]` where a digit appears (4). Edit `hook`, `title`, `t0/t1`, `mode`, then `shorts --only ids`.

## Order to run once all renders exist

1. `check all` — every part must show a table render, timing, `audio_final`, opener `yes`, seg shots `5/5`.
2. `part 1` … `part 9` — rerun each until `DONE` (≈ 2 runs per part at 6 threads).
3. `check all --deep` — frames = target, A–V within one frame, audio lag 0 ms, caption onset median −1 (= table),
   loudness ≈ −14 LUFS.
4. `act 1`, `act 2`, `act 3`.
5. `master` (add `--no-faststart` if it gets close to 10 min).
6. `cuts --parts` (the 9 part uploads with end hold + chapters), then `cuts` (rerun until no "budget reached").
7. `shorts` (rerun; ~25–30 s per short, ~15 per run) or `shorts --only ...` for the ones you want first.
8. `check all` — final table.

Then paste `M01_master_chapters.txt` into the description (fill every `[VERIFY]` first) and upload the `.srt` files as
captions (the burned-in captions are hidden under the 6 s segment shots).
