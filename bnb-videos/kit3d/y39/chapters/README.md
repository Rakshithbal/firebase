# Y39 chapter modules (North facing house plan basics — planning first: light, heat, air and room placement on a north-facing plot)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y19/Y28 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 why facing matters · ch2 entrance ·
ch3 living areas · ch4 bedrooms · ch5 five tips (counter "n / 5") · ch6 close.
- `full.js` is Y19's framework (tile with a deeper front margin so the road lies on the tile = the NORTH side, compass pedestal beside the tile,
  neighbourhood props near the compass hidden) with the kit swapped to `kit/northplan39.js`. Extra: `env.sunTo(u, k)` swings the key light towards
  the sun ball on the arc (u 0 = east … 1 = west, k = blend), so the shadows follow the sun in ch1/ch3/ch4/ch5/ch6. The kit's `after()` runs after
  the chapter updates (windows, chajjas and their glass shadows follow their blocks); `face(camera)` turns the 3D boards.
- `env.E` = `buildNorth39(W)`: plan feet, x = 0 EAST … 30 WEST, y = 0 NORTH (road) … 40 SOUTH. `E.reset()` every frame shows the FINISHED example
  house (all blocks, windows, porch, car, desk, sink; no roof, no sun). Pieces: `plot.set/road`, `gate.set(x, open)/arc(a, colour)/glow/tall(h, rail)`,
  `compass.set/north(spin)`, `sun.arc(p)/ball(u, a)/at(u)`, `tints.north/south/west`, `blocks.<living|kitchen|dining|bed1|bed2|stair|toilet|store>.set(p,
  slide, rect, hk)/glow` (hk = height factor; `FOOT` = footprint slabs), `wins.<livN|livN3|kitE|kitS|bed1S|bed1E|bed2S|bed2N|bed2W>.glow/shadow/on`,
  `chajja.set(p, which, glow)`, `westHeat.set(a, y0, y1, colour)`, `door.set(x, a, glow)`, `porch.set(p, rack)`, `rain.set(a, t)`, `car.set(p, x, y, glow, colour)`,
  `desk.set(p, slide)`, `plumbing.set(line, sink, snap, glow)`, `shaft.set(a)` (morning beam into the kitchen), `arrow.set(i, p, from, to, colour, width)`,
  `path.set(p, pts)`, `roof.set/glow/finish/shaft(open, beam)/dark`, `tree.set(p, shade)`, `boards.<title|visit|vaastu|link|deep|myth|fact|check>`, `cams`, `boardCam`.
- `_ui.js`: Y15/Y28 helpers (`gcard`, `chip`, `win`, `tick`) + `blk`, `FOOT`, `lerpR`, `bare(E)` (hide the finished-house props for the early chapters).
- Colour code: orange = the one idea per moment (sun arc, morning sun, light shaft, the walk), cool blue = soft north light, teal = fixes / shade /
  buffer / breeze, red = mistakes only (gate swing into the car, hot west bedroom, tall front wall, dark middle, myth board).
- RULES: no numbers at all on screen (no setbacks, sizes, depths, angles, temperatures, costs). Sun path is "most of the year / leans a little south"
  [VERIFY]; Vaastu appears once as "many families also consider" + "ask a consultant" and points to the main entrance video (Y19). The layout is a
  generic example; approvals → "confirm with your local authority", roof/structure → "ask your engineer", chajja depth → "ask your architect".
