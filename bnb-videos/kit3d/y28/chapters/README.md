# Y28 chapter modules (30x50 house plan — best layout ideas: family home vs home + rental on the long plot)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y15 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks · ch2 family layout ·
ch3 the rental option · ch4 parking for everyone · ch5 five mistakes (counter "n / 5") · ch6 close.
- `full.js` is Y15's framework with the tile adapted to the deeper plot (`PD = 50`; `W`, tile, light strip, city and garden all use 30×50) and a
  second tile (`tile2`, option B) at `X2 = 42` ft beside the hero tile, shown only when a chapter calls `env.split(a)` (it slides in; the street sinks
  flat and the garden hides).
- `env.P` = option A (hero tile), `env.P2` = option B (second tile): both `buildPlan28()` from `kit/plan28.js` (house.js read-only + the generic plan
  `PLAN28`: sit-out · living · stair space · kitchen · dining · open courtyard · elders' room · passage · two bedrooms · two baths).
  Handles: `dims`, `strips`, `buildable`, `buildLine`, `sun`, `middle.set(dark, ends)`, `court.set(open, roof, slide)`, `breeze`, `neighbour`, `greyWin`,
  `elders`, `ghost.set(p, a, colour)`, `upBeds`, `stair.set(p, slide, colour)`, `columns.set(p, pads, colour)`, `rentalUnit`, `rentalSpace`, `passage`,
  `passArrow`, `entryArrow`, `tenantDoorArrow`, `meters.set(p, split, teal)`, `service`, `privacy`, `gates` (wall, swing), `parking` (setCar, carLine,
  clear, bay, scoot.set(p, block, aside)), `mistakes` (spill, path, footing), `boards` (title, family, rental, authority, engineer, bedrooms, three,
  rentvid, measure, paper, check), `boardCam(board, overrides)`, `cams`. Both `reset()` every frame in full.js; `face(camera)` turns the boards.
- `_ui.js`: Y15 helpers (`gcard`, `chip`, `win`) + `chip2` (chip on the option-B tile), `buildK(house, k)` (pure build/unbuild), `SPLIT` framing,
  `on2(env, cam)` (shift a framing onto option B).
- Colour code: orange = the one idea per moment (setbacks, buildable strip, side passage, stair near the gate), sky blue = the rental part,
  teal = fixes / services / elders' room, red = mistakes only.
- RULES: no setback sizes, room sizes, coverage, floor limits, costs or rents anywhere (the plan's margins are illustrative and never labelled);
  the only numbers are "30 ft / 50 ft" and "30×50". Every structural / approval point says "confirm with your engineer" or "check with your local authority".
