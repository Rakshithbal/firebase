# Y52 chapter modules (How to read a house floor plan — naksha)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y15/Y28/Y45 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 scale · ch2 walls and openings ·
ch3 symbols · ch4 dimensions · ch5 checks before you approve · ch6 close.
- `full.js` is Y45's framework on the standard 30×40 tile (`PW = 30, PD = 40`), with the kit swapped to `kit/naksha52.js`. Defaults each frame
  (`P.reset()`): the flat SAMPLE PLAN sheet, every wall/door/window/prop sunk back into its printed lines, nothing highlighted. Wide shots (s < 24)
  are pushed in a little by the rig (30×40 reads closer).
- `env.P` = `buildNaksha52()`: one plan object (`PLAN52`: living · stair · lobby · bed 2 · kitchen · dining · bath · bed 1 · bed 3) drives both the
  printed sheet (canvas texture) and the 3D model lifted from it. Handles: `sheet.turn(angle, scale, lift)`, `walls.set(outer, inner, cut)` /
  `walls.hi(key, colour, from, to)`, `windows.set(p, wallK)` (+ `windows.w3.set(p, shift, colour)`), `doors.list[i].set(p, open, flip)` with
  `.arc` / `.arc2` (traceable torus-piece swing arcs), `doors.byCode('D1')`, `slide.set(p, glide, arrow)`, `columns.set(p, glow)`,
  `stair.set(p, upArrow, landingGlow)`, `fittings.set(bath, kitchen)`, `loft.set(dashed, lift)`, `section.set(mark, cut)` + `cutFront(cut)`,
  `level.set(step, marker)`, `dims` (back, left, chain via `setChain(p, merge, bad)`), `roomDims` (inside / centre), `setbackLine`, `foot`,
  `furniture.set(p, wardrobe, fix)`, `walk`, `ticks.set([..])`, `pen.set([..])`, `titleBlock`, `scaleBar`, `north`, `mini` (plot model beside the
  tile), `boards` (title, list, legend, elec, plumb, units, checks, order, phone + ruler + `flash(red)`), `boardCam(board, overrides)`, `cams`.
- `_ui.js`: Y15/Y28/Y45 helpers (`gcard`, `chip`, `win`, `tick`, `cross`, `pill`) + `lift(P, k, open, o)` (walls, columns, panes, doors, slide up
  from the sheet together).
- Labels that must stay crisp (UP, A–A letters, code tags D1 · W1 · V1) are 2D chips anchored to 3D points (3D sprites came out dark under the
  post-processing), the sheet's own print carries the rest.
- Colour code: orange = the one idea per moment (title block, north arrow, UP arrow, section mark, loft outline, setback line), teal = fixes /
  "ask your engineer" / written dimensions, red = mistakes only (load-bearing?, prints resized, doors that hit, wardrobe with no wall, a chain that
  doesn't add up).
- RULES: no sizes, scales, wall thicknesses, ratios, door/window dimensions or any number on screen (dimension values are blurred blank pills, room
  sizes are "W × L"). Symbols are "usually / often". Structure → "ask your engineer"; changes to an approved plan → "your local authority".
