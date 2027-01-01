# Y59 chapter modules (30x60 house plan — best layout ideas: a long plot zoned front to back)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y15/Y45/Y51 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks · ch2 layout ·
ch3 light · ch4 parking · ch5 five mistakes (counter "n / 5") · ch6 close.
- `full.js` is Y51's framework with the tile adapted to the plot (`PW = 30, PD = 60`; `W`, tile, light strip, city and garden all use 30×60).
  Defaults each frame: house built (11 rooms), two plain grey neighbour blocks low on both sides (`P.neighbours.set(0.3)`).
- `env.P` = `buildPlan59()` from `kit/plan59.js` (house.js + furniture.js read-only + the generic plan `PLAN59`: front band = living; middle band =
  kitchen + utility · dining · courtyard open to the sky · stair; back band = short lobby · bed 1 · two grouped baths · bed 2; rear garden behind).
  Handles: `dims`, `strips` (front, left, right, back), `buildable`, `buildLine`, `bands.set(front, middle, back, op, col)` (+ `bands.list[i]`),
  `neighbours.set(h, press)`, `outdoor.set(court, wall, lawn, junk)` (default 1, 1, 1, 0), `corridor.set(p, gone, route)`, `dark.set(tunnel, middleDim)`,
  `through.set(route, hall, lobby)`, `wet.set(kitchenCluster, bathCluster, pipes)`, `stair.set(p, glow)` (default 1), `courtFill.set(p, glow)` (default 0),
  `court.set(open, spread)`, `roof.set(p)`, `lightWell.set(open, grille, drain)`, `skylight.set(p, light)`, `sun.set(p, u, ends)`, `breeze.set(p)`,
  `driveway.set(p, fold)`, `widen`, `parking` (setCar(p, x, y, doorsOpen, travel), walkPath, bay(p), sit(p); sit default 1), `boards` (title, rules, order,
  lost, roofEng, measure, setback, paper, check), `boardCam(board, overrides)`, `cams`. Rear bedroom doors = `house.ground.doors[6]` and `[7]`.
  `reset()` every frame in full.js; `face(camera)` turns the boards.
- `_ui.js`: Y15/Y28/Y45/Y51 helpers (`gcard`, `chip`, `win`) + `buildK(house, k)` for the 11-room plan.
- Colour code: orange = the one idea per moment (setback strips, buildable strip, bands, courtyard, light well, skylight, stair), teal = fixes /
  through-route / wet clusters / breeze / rear garden / covered bay / walking path / grille + drain, red = mistakes only (side corridor, dark tunnel,
  dark middle, side driveway + garage, bedrooms at the front, dumping yard), grey = neighbours.
- RULES: no setback sizes, room sizes, coverage, courtyard or light-well sizes, floor limits or costs anywhere (the plan's margins are illustrative
  and never labelled); the only numbers are "30 ft / 60 ft", "30×60" and "30-foot front". Every structural / approval point says "ask your engineer" or
  "check with your local authority".
