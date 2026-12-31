# Y18 chapter modules (Low budget house elevation ideas — engineer review)

Same contract and style as `../../y01/chapters/README.md` and the Y13 README (Y09/Y13 framework incl. flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.B` = `buildBudget(W)` from `kit/budgetelev18.js`; `env.H` = `B.H`, the Y04 house from `kit/elevation.js` (imported read-only; front face at plan y 5, stair bay y 4, levels 1.5 / 11.5 / 21.6).
  Pieces: `B.twins.set(a, { mess, stain, heat, darkL })`, `B.band`, `B.frame`, `B.screen.set(p, t, air)`, `B.stone`, `B.busy.set(p, red, wet)`, `B.fakeArch`, `B.glow.set(i, a)` (0 sunshades, 1 stair wall, 2 balcony, 3 parapet),
  `B.colours.set(p, keep)`, `B.darkWall.set(a, heat)`, `B.massing.set(a, bandP, stripP)`, boards `B.boards.plan / budget / paint / flip / check .set(p, state, flip)`, `B.finishes.set(p, which[4])` + `.dust(t, a)`,
  `B.glassFront.set(p, t)`, `B.jointLeaks.set(t, a)`, `B.bungalow.set(p, squeeze)`, `B.fixes.set(windows, sunshades, roof)`, camera presets `B.cams.wide / front / twins / board / boardR / stair / roof / swatch`.
  Also `env.roWall.wall.set(t, a)` (red streak, ground window column B) and `env.roDrip.drip.set(t, a)` (teal drops off the upper column-A sunshade), `env.rain(a)`, `env.counter(n, a)` (SKIP THIS n / 4).
- Every frame resets: plain cream front, terracotta frames ('#F1E4CF' / '#B9633A'), everything off; from `tl.start('S3_1') - 0.4` the budget front is ON: band + sunshades + sloped parapet top.
- `_say.js`: `say(env, a, kicker, line1, line2)` dark-glass card on the left third; `chip(env, text, [x, y, z], a, bg)` tag anchored to a plan point; `win(env, t, a, b)`.
- RULES: no prices, rates, cost percentages, brands or durability figures. Cost claims stay general ("little extra cost", "usually"), structural points say "confirm with your engineer".
  Orange = the one idea per moment, red = mistakes / skip items, teal = the fix.
