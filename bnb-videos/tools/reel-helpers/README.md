# Reel helpers (BNB R22–R120)

**Start with `BRIEF_R63-R120.md` in this folder:** the full context, references, past fixes, styles and the metrics each reel is judged on.

Small scripts used to build and ship the reels. Run everything from `bnb-videos/`. The tool setup (Lemo-Opuscar Kokoro voice, skia venv, ffmpeg, Playwright) is in `../HANDOFF.md`.

| File | What it does |
|---|---|
| `mklines.py <R> <dir>` | Writes `<dir>/lines.json` and `lines_hi.json` from `scripts/BNB_Reels_R61-R120_scripts.md`. Then voice it: `python3 tools/make_vo_voice.py <dir>/lines.json <dir>/audio_michael <dir>/timing_michael.json --voice am_michael` |
| `ship.sh <dir> <R> "<title>" <mp4> "<series>" "<style>"` | Removes intermediates, writes `<R>_caption.txt` + `<R>_package.md` (via `mkpkg.py`), commits and pushes. Set `CLAUDE_SESSION_URL` for the commit trailer. |
| `bp_tail.js` | Shared Blueprint tail: sequential scene fades, captions cut before the end card, opaque logo end card. Used by R43–R45, R57–R60. |
| `blueprint_plot_kit.js` | Plan-drawing kit for Blueprint reels (plot outline, setback hatch, rooms, stairs, sun, wind, car, scale bar). Used by R57–R60. |
| `board_quote_kit.py` | Document-board classes (Record, Slip, Quote, BarDrawing, RoleCard, Tag, Sticky, Bookmark…) on top of the cinematic-film engine. Used by R49–R52. |

## Engines to copy from (one per style)
- **Manual + 3D teardown:** `r61-cover-blocks` (newest), `r48-outdoor-tiles`, `r47-exterior-paint`.
- **Notebook:** `r62-water-in-concrete`, `r46-bedroom-finishes` (uses `tools/notebook/engine.js`).
- **Blueprint:** `r57-20x30-plot` … `r60-40x60-plot`, `r43`–`r45` (canvas page + `render.mjs` + `bp_tail.js`).
- **Document board:** `r49-cement-line` … `r52-missing-from-quote`, `r42-papers-to-keep` (skia, `scene.py` + `render.py`).

## Quality bar (from review of R01–R62)
- 1080x1920, 30 fps, Kokoro `am_michael`; length within 0.2 s of voice end + 2.8 s; -14 LUFS, true peak at or below -1.5 dBTP.
- Held frames show only the current scene: nothing peeking at the edges, the next scene never showing early, no near-empty frames (something meaningful from each scene's first frame).
- One orange (#EF4B06) idea per scene, one slam in the hook. No crossfades between overlapping text; scene changes are sequential.
- Tags and labels never under the caption strip. Captions one line (two at most), word-synced.
- End card: fully opaque, logo only. No invented numbers; disclaimers per the scripts' [VERIFY] lists.
- Review: probe stills at each line start + end before the full render, then read the contact sheet. Fix, then ship.
