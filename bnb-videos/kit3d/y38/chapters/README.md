# Y38 chapter modules (40x60 house plan — best layout ideas: one easy floor vs a duplex with a garden, and giving the open ground jobs)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y15/Y28 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks · ch2 option A, one floor ·
ch3 option B, duplex · ch4 using the open space · ch5 five mistakes (counter "n / 5") · ch6 close.
- `full.js` is Y28's framework with the tile adapted to the 40×60 plot (`PW = 40`, `PD = 60`; `W`, tile, light strip, city and garden all use 40×60) and
  a second tile (`tile2`) at `X2 = 52` ft beside the hero tile, shown only when a chapter calls `env.split(a)` (it slides in; the street sinks flat and the
  garden hides). `env.rain(a)` dims the sun for the rain beat.
- `env.P` = hero tile, `env.P2` = second tile: both `buildPlan38()` from `kit/plan38.js` (house.js read-only). Each holds TWO houses on one plot:
  `P.houses.A` (single-floor spread: living + bedroom side by side along the front, dining, middle hall, bedrooms, kitchen on the left wall with a back door)
  and `P.houses.B` (duplex: living, stair beside it near the entrance, elders' room, dining, kitchen, stacked bath, store; upstairs lounge + three bedrooms +
  two baths). `houses.X.build(k)` is a pure build/unbuild (1 = built, 0 = gone); `houses.B.upper(p)` overrides the upper floor. Default each frame
  (`reset()`): A built, B gone, compound wall + closed gate, every prop off.
  Handles: `dims`, `strips`, `buildable`, `buildLine`, `allowance.set(p, a)`, `sideBySide.set(p, slide)`, `frontGlow[]`, `kitchenGlow`, `yardA`,
  `middle.set(dark, skylights)`, `walks.set(long, short)`, `spread.set(foundation, roof)`, `footprint.set(p, shrink)`, `lawn`, `yardB`, `sitOut`,
  `stair.set(p, slide, colour)`, `stairLight`, `ghostUp`, `ghostFuture`, `upRooms.set(beds, lounge)`, `eldersB`, `bathStack.set(p, pipe)`, `columns.set(p, pads)`,
  `drying`, `treeSpot.set(tree, ring)`, `rain.set(a, t, arrows, pit)`, `gates` (wall, swing), `parking` (setCars(p, doors), scoot, clearSet),
  `bigRoom.set(p, shrink, freed)`, `clash.set(p, spread)`, `footing`, `boards` (title, single, duplex, authority, engineer, compare, measure, paper, check),
  `boardCam(board, overrides)`, `cams`; `face(camera)` turns the boards (yaw only).
- `_ui.js`: Y15/Y28 helpers (`gcard`, `chip`, `win`) + `chip2` (chip on the second tile), `SPLIT` framing, `on2(env, cam)`.
- Colour code: orange = the one idea per moment (setbacks, buildable area, the stair hinge, foundation/roof of the spread), sky blue = total built area /
  future floor ghosts, teal = fixes (skylights, short walk, elders' room, lounge, stacked baths, clearance strips, soak pit), red = mistakes only.
- RULES: no setback sizes, room sizes, coverage, floor limits, costs or tree distances anywhere (the plans' margins are illustrative and never labelled);
  the only numbers are "40 ft / 60 ft", "40×60" and the script's "40 ft front". Every structural / approval point says "your engineer" or "your local authority".
