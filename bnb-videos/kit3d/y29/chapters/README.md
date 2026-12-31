# Y29 chapter modules (House plan with a rental portion)

Same contract and style as `../../y01/chapters/README.md` and the Y13/Y16 READMEs (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
`full.js` scales every camera framing by `ZOOM = 1.3`.
- `env.R` = `buildRentalPortion(W)` from `kit/rentalportion29.js`: `layout.only(name) / swap(a, b, u)` for `side` / `rear` / `gf`; `homes.{famS, rentS, famR, rentR, famG, rentG}` (set, open(a) roof lifts, tint, doorGlow, dbGlow, winGlow, winRaise, swing, lift, shift, tankTint);
  `wet` (slide, glow), `yard` (verandah + parking + car; warn), `screen`, `stair` (gf outside stair), `gate` (open, glow), `path.set(name, p)`, `meters`, `elec`, `water` (set / shared), `drain`, `access`, `link` (lock, open),
  `struct` (side footings, gf grid, shiftR, joint, ghostFloor), `ghost`, `dims.width / length`, `boards.soil / approval (stamp) / cert / agree`, `core`, `walks.bad / side / rear / gf`, `cams`, `FAM` / `RENT` colours.
- `_r.js`: `note()` dark-glass card, `chip()` tag on a plan point, `layoutAt()` layout sequence with swap transitions.
- RULES: education only. No setbacks, unit sizes, rents, returns, costs, coverage or legal rules on screen. Structure = "confirm with your engineer"; approvals = "your local authority"; agreement = "an advocate". Boards are SAMPLE.
