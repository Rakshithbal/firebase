# Y15 chapter modules (30x40 house plan — best layout ideas: single floor + keeping a future floor possible)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13 README (Y09–Y13 framework).
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks · ch2 single-floor layout ·
ch3 planning for G+1 · ch4 parking · ch5 five mistakes (counter "n / 5") · ch6 close.
- `env.P` = `buildPlan15()` from `kit/plan15.js` (uses `kit/house.js` read-only with the generic plan `PLAN15`, defined in the kit file; no shared plan JSON edited).
  `P.house` / `env.house` (buildIn, storeys…), `P.ov` (house.js overlays), `dims`, `strips` (front/left/right/back), `buildable`, `buildLine` (dashed boxes),
  `bands` (public/working/quiet), `wetWall`, `drain`, `light.set(dark, open)`, `columns`, `ghost` (future floor), `stairs` (+ `.entry` arrow), `services`,
  `gates` (wall/slide/swing), `parking` (scoot, setCar, carLine, clear, bay), `mistakes` (spill, corridor, bed, column), `boards` (3D canvas boards:
  title, authority, engineer, future, g1, measure, paper, check), `boardCam(board, overrides)` (close framing of a board), `cams`.
  `P.reset()` runs every frame in full.js; `P.face(camera)` turns the boards (yaw only) to the camera after the camera is set.
- `_ui.js`: Y11/Y13 helpers + `gcard` (dark-glass card, kicker + 1–4 lines, left third), `chip` (tag on a 3D plan point; auto-hides over the caption band /
  note / mark), `win`.
- RULES: no setback sizes, room sizes, coverage, FAR, floor limits or costs anywhere (the plan's margins are illustrative and never labelled).
  Every structural / approval point says "confirm with your engineer" or "check with your local authority". The 30×40 G+1 plan is Y02 (linked by board).
