# Y56 chapter modules (30x30 house plan — best layout ideas: a square plot planned in quarters around a compact core)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y15/Y28/Y45 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks · ch2 layout ·
ch3 light · ch4 parking · ch5 five mistakes (counter "n / 5") · ch6 close.
- `full.js` is Y45's framework with the tile adapted to the square plot (`PW = PD = 30`) and the kit swapped to `buildSquare56()`.
  Defaults each frame: house built, two plain grey neighbour blocks low on both sides (`P.neighbours.set(0.42)`), every prop reset.
- `env.P` = `buildSquare56()` from `kit/square56.js` (house.js + furniture.js read-only + the generic plan `PLAN56`: living (front-left) · kitchen
  (front-right) · bed 1 (back-left) · bed 2 (back-right) in a pinwheel around the core (stair · dining · bath · lobby)). Handles: `dims`,
  `strips.{front,left,right,back}.set(p, alpha, colour, rect)` and `buildable.set(...)` (resizable glow slabs, `P.SR`, `P.RECTS`, `P.lerpR`), `buildLine`,
  `neighbours.set(h, press, hRight)`, `road2` (corner plot), `bands.set(p, spill, colour, h, z0)`, `corridor`, `quarters.set(p, centre)`,
  `core.set(block, stair, bath, duct, airOut, upperBath, stairColour)`, `walks`, `sources.set(front, back)`, `breeze.set(kitchen, bed2, living)`, `hiWin.set(p, beam)`,
  `coreDark`, `skylight.set(p, light)`, `future.set(ghost, tower, entry, columns, ghostAlpha)`, `blocks.{living,store,bed,bath}.set(p, rect, colour, h)`,
  `winMark.set(a, colour)` (living main window), `gates` (wall, slide(p, x, glow)), `parking` (setCar(p, x, y, doorsOpen), scoot, walkPath, bay, CAR),
  `boards` (title, authority, engineer, fit, future, measure, early, paper, check), `boardCam(board, overrides)`, `cams`, `rz(rect, z0, z1, colour)` for
  chapter-made glow slabs. `reset()` every frame in full.js; `face(camera)` turns the boards.
- `_ui.js`: Y15/Y28/Y45 helpers (`gcard`, `chip`, `win`) + `buildK(house, k)` for the 8-room plan.
- Colour code: orange = the one idea per moment (setback strips, buildable area, core, light sources, car corner), teal = fixes / quarters / air /
  walks / entrance path, red = mistakes only (long-plot bands, corridor, living in the centre, store in a corner, closed bath, blocked window),
  grey = neighbours. Outside ch2 the stair is drawn neutral (`'#CFC7BA'`).
- RULES: no setback sizes, room sizes, coverage, duct sizes, floor limits or costs anywhere (the plan's margins are illustrative and never
  labelled); the only numbers are "30 ft / 30 ft" and "30×30". Every structural / approval point says "your engineer" or "your local authority".
