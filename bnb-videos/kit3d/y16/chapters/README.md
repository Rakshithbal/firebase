# Y16 chapter modules (30x40 G+2 house plan with rental floors)

Same contract and style as `../../y01/chapters/README.md` and the Y11–Y13 READMEs (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
`full.js` scales every camera framing by `ZOOM = 1.45` (the G+2 building is tall), so `s` values in the kit cams and chapter overrides are pre-zoom.
- `env.R` = `buildRental(W)` from `kit/rental16.js`: `floors[k]` (set(p, sep), tint(col, a), doorGlow, dbGlow), `stack(p, sep)`, `stair` (set, mid(m) middle→side, tint, windows),
  `gate` (set, open), `bikes`, `meters` (set, glow), `elec` (3 colour lines), `water` (set = 3 teal lines, shared(p) = one red line), `shaft` (glow, panels), `roof.tanks / roof.solar`,
  `cols` (set, jog, jogFix), `ghost`, `boards.soil / plan / cert` (3D SAMPLE boards), `core`, `walkSide / walkMid` (chevron arrows), `cams`, `FLOOR_COL` (owner orange · rental sand · rental sky).
- `_r.js`: `note()` dark-glass card (kicker + short lines with tick/cross; later lines show faintly then light up on their word), `floorTag()` chip on a floor.
- RULES: education only. No FAR, setback, height, stair-width, size, cost or rent numbers. Structure = "confirm with your engineer"; rules / approvals = "check with your local authority";
  meters / water = "ask your local electricity and water offices". Plans and certificates are SAMPLE boards.
