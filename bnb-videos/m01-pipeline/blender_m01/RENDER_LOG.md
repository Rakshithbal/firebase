# BNB M01 · Blender cinematic shots · render log

## Status (28 Dec, ~17:40 IST)
- **No full shots rendered yet.** The RTX 3050 Ti is shared with the M01 table-render job (another Blender, `film.py anim 1080`,
  ~2.5 GB VRAM, 98 % GPU); the coordinator asked for single test frames only until that job finishes.
- Assets downloaded (CC0, Poly Haven): 9 HDRIs @4k, 24 PBR texture sets @2k, 20 models — `..\assets\` + `..\assets\CREDITS.md`.
- Scripts: `scripts\cine.py` (core look), `scripts\envs.py` (environments), `scripts\shots.py` (54 shots), `scripts\run.py` (entry).
  All 9 openers build without errors (validated); 45 segment shots are defined (not all test-rendered yet).

## Test frames (1920x1080, in `test\`)
| Frame | Notes | Time |
|---|---|---|
| op01_coldopen_0060.png (earlier pass) | dawn backlight, god rays through the back-row gap, station peg in focus | 65 s incl. ~40 s shader compile (32 spp, GPU free) |
| op04_site_setup_0100.png | morning site yard, pastel neighbours, heaps, bricks, steel, blue drum | 61 s total, 4.7 s sampling (GPU free); 136 s shared |
| seg_S37_0090.png | kitchen interior, window sky light | 70 s total (GPU shared) |

Per-frame cost: shader compile ~40-55 s once per process, then ~5 s/frame (12 spp, bars-area only) on a free GPU;
2-6x slower while the table job runs.

## How to render (once the GPU is free)
    bash tools/render_shot.sh op01_coldopen 60      # one shot, 60-frame chunks, resumable, encodes + deletes PNGs
    bash tools/render_all.sh                         # everything (9 openers, then seg_S01..S45)
Single frame look test:  bash tools/tf.sh op09_finale:150
Progress lines append to RENDER_LOG.txt.
