# Y67 chapter modules (Slab casting day — checks before the concrete arrives; Mistake of the Week; review: Engineer)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y48/chapters/README.md` (Y23/Y48 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.S` = `buildSlab(W)` from `kit/slab67.js`. The kit root is dropped by `S.Z0 = −1.22` onto the tile top (z = 0 is the plot surface); `full.js` projects chips with `WL(x, y, z + S.Z0)` and aims the camera at `fz + S.Z0`.
  Heights: floor `S.ZP`, shuttering plate top `S.ZS`, concrete top `S.ZC`.
  Props: `shell`, `underLight`, `plates` (set(a, sag, gap, drip, tone)), `edges`, `props` (set(a, bad, fix, brace, pull, tone)), `level` (set(a, off)), `mesh` (set(a, lift, rust, red, xtra)),
  `covers` (set(p, n, glow)), `topBars` (set(a, dip, red, lift)), `chairs`, `planks` (set(p, glow)), `feet`, `conduits` (set(a, n, missing, float, ties, tone)), `sleeves`, `opening` (set(a, glow)), `cut`,
  `concrete` (set(a, front, split, setK, joint, alpha, dry, cure) + frontAt(f)), `wave`, `cracks` (top(p) / corner(p)), `mixer` (set(a, roll, spin)), `hose` (set(a, red, pull)), `cubes` (set(a, fill)),
  `bubbles`, `ponds` (set(edge, water, t, teal)), `sacks`, `sun`, `dip` (ghost bow: set(a, k, x, y, z)), boards `drawing`, `plan`, `ready`, `label`, `calendar`, `who`, `written`, `closeList`
  (set(p, unroll) + redraw(key, …)), `markers`, `cams`, `freeUnder`, `P`.
- `env.free = { pos, look, fov, k }` (kit-local vectors from `S.P`) flies the camera from the rig into a free pose as k goes 0 → 1 — used for the under-slab shots (`_ui.js` `under(env, k, t, o)`).
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point, `site` = the standard pre-pour slab, `under` = the under-slab camera; `W` logs a console error for a missing word).
- Chapters: ch0 opening · ch1 shuttering and props · ch2 steel and cover · ch3 conduits and openings · ch4 the pour · ch5 curing and props · ch6 close (checklist). A "CHECK n / 5" counter sits under the BNB mark in ch1–ch5.
- RULES: no cover sizes, bar sizes, spacing, concrete grades, water amounts, strengths, curing days, prop-removal times, pour timings or percentages anywhere. Tags are blank:
  "[cover: as your drawing says]", "[date · part of house]", "[days: ask your engineer]", "[when and in what order: your engineer]". The mixer has no brand.
  One orange idea per moment, red only for mistakes, teal for fixes. Flicker: decals ≥ 0.04 ft proud with polygonOffset, touching boxes keep gaps.
