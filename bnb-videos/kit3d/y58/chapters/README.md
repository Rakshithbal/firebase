# Y58 chapter modules (40x40 house plan — best layout ideas: the square plot, block vs L vs U / courtyard, gathering the open space)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y15/Y28/Y38 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks · ch2 the layout (block · L · U,
room order, grouped bathrooms) · ch3 open space (courtyard sun/air, rain + drain, side garden, path ring, veranda, "later" ghost) · ch4 parking for two
(cars, doors open, walking line, garden to the side, porch, sliding / swing gates) · ch5 five mistakes (counter "n / 5") · ch6 close.
- `full.js` is Y38's framework with the tile adapted to the 40×40 plot (`PW = 40`, `PD = 40`) and the split view removed (one tile, one kit instance).
  `env.rain(a)` dims the sun for the rain beat; `env.counter(n, a)` draws the mistake counter.
- `env.P` = `buildPlan58()` from `kit/plan58.js` (house.js + furniture.js read-only). One single-floor courtyard house: living + entrance near the road,
  dining + kitchen on the left beside the courtyard, two bedrooms on the garden side, two bathrooms on one wet wall, utility at the back, a central
  courtyard open to the sky. `houses.A.build(k)` is a pure build/unbuild (the courtyard paving follows it). Default each frame (`reset()`): house built
  (cut-away, no roof), compound wall + closed swing gate + entrance path, every prop off.
  Handles: `dims`, `strips` (+ `stripAll(p, a, col)`), `buildable`, `buildLine`, `massing.set(p, shapeA, shapeB, u, {core, op})` with shapes
  `full · block · L · U · hero`, `shapeFx.L(garden, glow)`, `shapeFx.U(court, glow)`, `gather.set(p, u)` (thin ring strips → one garden piece),
  `garden.set(p, rect)` / `garden.slide(p, u)` (front → side), `sideGarden.set(p, tree)`, `tree`, `roof.set(p)` (hole over the courtyard),
  `court.sun / air(p, t) / rain(a, t) / flood(p, red) / slope / drain(p, arrows)`, `pathRing`, `veranda.set(p, shade)`, `ghost.set(p, pads)`,
  `bathCluster.set(p, gather, wetWall, drainLine, messyPipes)`, `darkRoom.set(p, slide)`, `gates` (wall, slide(p, open), clear, swing(p, open, arcs, col)),
  `entry`, `parking` (setCars(p, doors, spread), walk(p, spread)), `porch`, `boards` (title, authority, gather, shapes, paper, measure, drawing, check),
  `boardCam(board, overrides)`, `cams`; `face(camera)` turns the boards (yaw only).
- `_ui.js`: Y15/Y28/Y38 helpers (`gcard`, `chip`, `win`, `tick`, `cross`, `pill`).
- No setbacks, room sizes, coverage, courtyard sizes, floor limits, costs or numbers on screen apart from the plot size (40×40).
