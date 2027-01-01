# Y51 chapter modules (25x40 house plan — best layout ideas: making a narrow plot feel open)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y15/Y45 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks · ch2 layout ·
ch3 light · ch4 parking and the front · ch5 five mistakes (counter "n / 5") · ch6 close.
- `full.js` is Y45's framework with the tile adapted to the plot (`PW = 25, PD = 40`; `W`, tile, light strip, city and garden all use 25×40).
  Defaults each frame: house built, two plain grey neighbour blocks low on both sides (`P.neighbours.set(0.3)`).
- `env.P` = `buildPlan51()` from `kit/plan51.js` (house.js + furniture.js read-only + the generic plan `PLAN51`: living · kitchen · dining · side
  courtyard notch (right side, where living meets dining) · central corridor ending in a back window · bed 1 · two baths sharing a wet wall · bed 2).
  Handles: `dims`, `strips` (front, back, left, right), `buildable`, `buildLine`, `neighbours.set(h, press, hRight, colRight)`, `outdoor.set(front, back, side)`
  (paved court, yard + drying line, passage + planters; default 1), `inner` (removable walls: living, kitchen, corr, a, b; `inner.set(p)`), `counter` (default 1),
  `dark.set(a, redRooms)`, `sight.set(p, blocked, glow, pFull)`, `fan.set(p, spin, t)`, `blocks.set(p, slide)`, `wetWall`, `ghost`, `squeeze` (third bedroom),
  `courtFill.set(p, glow)` (default 1 = filled; chapters 3+ set 0), `court.set(open, cover, rain, t, air)`, `sources.set(front, back, top, side)`,
  `vents.set(p, light)`, `badVent.set(p, up)`, `stair.set(p, open, light)`, `endWall`, `frontWall.set(tall, low, red)` (default low wall + grille),
  `parking` (setCar(p, x, y, doorsOpen, out), scoot.set(p), walkPath, sit(p)), `boards` (title, sides, engineer, jobs, kitchen, g1, court, rail, measure,
  rules, y45, paper, check), `boardCam(board, overrides)`, `cams`. `reset()` every frame in full.js; `face(camera)` turns the boards.
- `_ui.js`: Y15/Y28/Y45 helpers (`gcard`, `chip`, `win`) + `buildK(house, k)` for the 9-room plan.
- Colour code: orange = the one idea per moment (setback strips, buildable area, the courtyard notch, light sources, ventilators), teal = fixes /
  sightline / outdoor jobs / wet wall / open rail / walking path / air, red = mistakes only (small dark rooms, blocked view, solid stair wall, tall front,
  low vent, third bedroom squeeze), grey = neighbours and dead strips.
- RULES: no setback sizes, room sizes, coverage, courtyard sizes, wall or gate heights, floor limits or costs anywhere (the plan's margins are
  illustrative and never labelled); the only numbers are "25 ft / 40 ft", "25×40" and "20×40" on the watch-next board. Every structural / approval point
  says "ask your engineer" or "check with your local authority".
