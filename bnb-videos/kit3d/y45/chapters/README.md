# Y45 chapter modules (20x40 house plan — best layout ideas: a narrow 2BHK in a line that breathes)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y15/Y28 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks · ch2 layout ·
ch3 light and air · ch4 parking · ch5 five mistakes (counter "n / 5") · ch6 close.
- `full.js` is Y28's framework with the tile adapted to the narrow plot (`PW = 20, PD = 40`; `W`, tile, light strip, city and garden all use 20×40);
  the split view / second tile of Y28 is removed. Defaults each frame: house built, two plain grey neighbour blocks low on both sides (`P.neighbours.set(0.42)`).
- `env.P` = `buildPlan45()` from `kit/plan45.js` (house.js + furniture.js read-only + the generic plan `PLAN45`: living · side passage · kitchen ·
  dining · open light well · bath (+ service duct) · bed 1 · bed 2). Handles: `dims`, `strips`, `buildable`, `buildLine`, `neighbours.set(h, press, hRight, colRight)`,
  `blind`, `sideWin.set(p, red)`, `dark.set(tunnel, middle, ends)`, `well.set(open, cover, rain, t)`, `sources.set(front, back, top)`, `passage.set(p, short, colour)`,
  `paths.set(bad, good, branches, redBed1)`, `ghost`, `upBeds`, `stair.set(p, slide, colour)`, `skylight.set(p, light)`, `service.set(duct, door, baths, upper)`,
  `scatter.set(p, gather)`, `breeze.set(p, low)`, `vent`, `gates` (wall, swing), `parking` (setCar(p, x, y, doorsOpen), scoot.set(p, x), blockPath, clearPath),
  `stilt.set(p, glow, bay)` (lifts the ground storey onto columns), `boards` (title, authority, engineer, g1, well, measure, stilt, elevvid, paper, check),
  `boardCam(board, overrides)`, `cams`. `reset()` every frame in full.js; `face(camera)` turns the boards.
- `_ui.js`: Y15/Y28 helpers (`gcard`, `chip`, `win`) + `buildK(house, k)` for the 8-room plan.
- Colour code: orange = the one idea per moment (setback strips, buildable strip, side passage, light well, duct, light sources), teal = fixes / air /
  clear paths / bath stack, red = mistakes only, grey = neighbours and blind walls.
- RULES: no setback sizes, room sizes, coverage, light-well or duct sizes, floor limits or costs anywhere (the plan's margins are illustrative and never
  labelled); the only numbers are "20 ft / 40 ft" and "20×40". Every structural / approval point says "confirm with your engineer" or "check with your local authority".
