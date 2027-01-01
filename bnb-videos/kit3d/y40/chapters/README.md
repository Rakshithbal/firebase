# Y40 chapter modules (Elevation designs for 30x40 house — engineer review)

Same contract and style as `../../y01/chapters/README.md` and the Y13/Y30 READMEs (Y09/Y13 framework incl. flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.B` = `buildElev40(W)` from `kit/elev40.js` (new kit, own geometry): the standard 30x40 G+1 house (x 3..27, front face plan y 6, plinth 0..1.5,
  first-floor slab band 11.5..12.3, roof 21.5, parapet top 25.1) with a stair tower x 21..27 on the right, on the 30×40 tile.
- **Front state**: every frame the framework applies the COMPOSED front (`B.CALM`); `B.BOX` is the plain identical box (flush tower, centred
  projecting balcony, no accents, plain paint). Chapters override fields with `env.fs({ ... })` inside `update(t)`; the framework then calls
  `B.front.set(Object.assign({}, CALM, FS))` once. Fields:
  `grow` · `row` (street row of identical boxes rises on sunk tiles) / `rowNb` (the nearest two stay as neighbours) / `nbTint` ·
  `rise` (tower above the parapet), `proj` (tower projects), `towerGlow` (orange outline + glow) · `side` (balcony: centre of the whole face → left side) ·
  `balP` (projection 0..1), `balR` (recess 0..1), `rail`, `railGlow` (teal) · `shades` (sunshades) · `boxRed` (red box outline) · `bands`, `bandHi` (0 base, 1 body, 2 top) ·
  `busy`, `arch`, `busyRed` (clashing patches on every surface + a stuck-on arch) · `stone`, `texture`, `wood` (accent swatches: 0 hidden, ~0.15 floating beside the house, 1 snapped on) ·
  `paintBody`, `paintBase`, `paintTower`, `clash` (colour by band) · `patch`, `patchU` (test patch; colour shifts with the time of day) ·
  `structGlow` (tower, balcony slab, sunshades, parapet glow orange) · `crack` (red crack on the balcony slab) · `eye` (teal eye-level band) ·
  `shadow` (balcony shadow on the wall), `cant` (cantilever glow), `setback` (teal setback line on the yard) · `chairs`, `rack`.
- Other pieces: `B.sun.set(a, u)` (arc + sun, u 0 = east … 1 = west), `B.front.chip(key, a, fly, ring)` (3D colour chips: body / base / tower / clash / calm),
  `B.front.splash(t, a)`, `B.front.bal(state)` (balcony anchor numbers), `B.stacks[i].set(p)` (3 budget stacks), `B.boards.fix / draw / check .set(p, state)`, `env.rain(a)`.
  Camera presets `B.cams.wide / front / street / balcony / balside / tower / base / sun / stacks / board / yard`.
- `_say.js`: `say(env, a, kicker, line1, line2)` dark-glass card on the left third; `chip(env, text, [x, y, z], a, bg)` tag anchored to a plan point; `win(env, t, a, b)`;
  `mix(A, B, q)` blends two front states; `watchNext(env, a, l1, l2)`.
- RULES: the only number is the plot size (30×40). No balcony depths, projection limits, railing heights, sunshade depths, prices, brands or durability figures.
  Balcony structure, railings and projection over the setback → "your engineer / local rules". Orange = the one idea per moment, red = mistakes, teal = the fix.
  Links to Y18 once (ch4) and Y30 once (ch5).
