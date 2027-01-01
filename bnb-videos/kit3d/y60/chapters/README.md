# Y60 chapter modules (24x40 house plan — best layout ideas: a practical family 2BHK for a busy weekday)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y45/Y51 READMEs.
Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look). Chapters: ch0 opening · ch1 plot and setbacks (services first) ·
ch2 layout (stair first, rooms, utility yard, common bath, storage) · ch3 light · ch4 parking · ch5 five mistakes (counter "n / 5") · ch6 close.
- `full.js` is Y51's framework with the tile adapted to the plot (`PW = 24, PD = 40`). Defaults each frame: house built, neighbours low.
- `env.P` = `buildPlan60()` from `kit/plan60.js` (house.js + furniture.js read-only + generic `PLAN60`: 0 living · 1 dining · 2 kitchen · 3 passage ·
  4 common bath · 5 bed 2 · 6 bed 1 · 7 bath 1 attached). Handles: `dims`, `strips` (front, back), `buildable`, `buildLine`, `neighbours`, `court`,
  `yard.set(p, glow)`, `sump.set(p, moved, red)` / `sump.pos(moved)`, `tank` (default 0), `meter`, `drain`, `frontWall.set(p, smallOpen, bigOpen, glow)`,
  `stair.set(p, pose, col, glow, {shade, store, cover})` + `stair.pose(a, b, u)` (poses: inside, outside, middleBad, middle, window, bedroom),
  `rooms.set(i, p, col)`, `wins.set(i, a)` / `wins.all(a)`, `chajjas`, `rain.set(r, t)`, `fans.set(p, spin, t)`, `smoke`, `breeze`, `light` (shaft),
  `storage.set(wardrobes, loft)`, `guest`, `through`, `kd` (dashed paths), `tub.set(p, moved)`, zones `zK zD zCB zB1`,
  `parking` (setCar(p, x, y, doorsOpen, red, lift), scoot.set(p, trapped, exit), walkPath, CAR), `plinth`, `ramp.set(p, glow)`, `power.set(p, glow)`,
  `boards` (title, services, stair, rule, chajja, measure, ramp, power, paper, check), `boardCam`, `cams`. `reset()` every frame; `face(camera)` turns boards.
- Camera note: `s` is pixels per foot (bigger = closer), `pitch` is the angle from vertical (small = top-down), negative `yaw` = camera on the right side.
- `_ui.js`: Y51 helpers (`gcard`, `chip`, `win`, `tick`) + `buildK(house, k)` (whole house) and `roomsK(house, k)` (shell stays, rooms rise).
- Colour code: orange = the one idea per moment (setback strips, the chosen stair, chajjas, ramp), teal = fixes / checks (room and path glows,
  moved sump, small gate, breeze), red = mistakes only (car on the sump, stair across a path / window / bedroom, path through a bedroom, tub in the bath,
  trapped scooter).
- RULES: no setback, room, stair, ramp, tank or sump sizes, coverage, floor limits or costs anywhere; the only numbers are "24 ft / 40 ft" and
  "24×40". Every structural / approval point says "ask your engineer" / "check with your local authority" (power point: "ask your electrician").
