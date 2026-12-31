# Y30 chapter modules (Small house front elevation ideas — engineer review)

Same contract and style as `../../y01/chapters/README.md` and the Y13/Y18 READMEs (Y09/Y13 framework incl. flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.B` = `buildSmallFront(W)` from `kit/smallelev30.js` (new kit, own geometry): a narrow G+1 house (x 9..21, front face plan y 5, stair tower front y 4.6,
  levels ground 1.5 / first 11.5 / roof 21.5, tower top 29.5) between two taller plain neighbour blocks, on the 30×40 tile.
- **Front state**: every frame the framework applies the CALM front (`CALM` in the kit; from `S3_4` on also `fins: 1`). Chapters override fields with
  `env.fs({ ... })` inside `update(t)`; the framework then calls `B.front.set(Object.assign({}, CALM, …, FS))` once. Fields:
  `grow, nb` (house / neighbours rise) · `win` (0 messy → 1 aligned), `fewer` (→ fewer, larger) · `tank, parapet` (0 normal → 1 raised), `screen` (tank screen) ·
  `pipes, pipesSide` (face → side), `duct` · `meterOn, meter` (face → recess in the gate pillar) · `entry` (flush → recessed door) · `frame` (projecting frame round the
  first-floor window; its top is that window's sunshade) · `shade, slope` (stair-window sunshade, flat → sloped + teal drip edge) · `fins, slats, reveal` ·
  `patches, patchRed` (six busy material patches) · `tiles, tilesRed` (tiny tile panel) · `plinth, dirt` · `gate, gateStyle` (ornate → matched slats) · `car` ·
  `red` (tank/pipes/meter glow red) · `accent` (stair tower in warm stone with grooves) · `band` (coping band at the parapet top) ·
  `glowV, glowVgrow` (orange tower outline) · `glowH, glowHgrow` (teal parapet bar) · `realFront` (first-floor outline) · `fixGlow` (drip edge glow).
- Other pieces: `B.sun.set(a, u, rayA, block, colour, blockY, targets)` (arc + sun + rays to the first-floor window, u 0 = east … 1 = west),
  `B.front.splash(t, a)`, `B.front.air(t, a)`, `B.stacks[i].set(p)` (4 priority stacks), `B.boards.flip.set(p, 0, flip)` / `B.boards.check.set(p, n)`,
  `env.roWall.wall.set(t, a)` (red streak under the stair-window ledge) / `env.roDrip.drip.set(t, a)` (teal drops off the drip edge), `env.rain(a)`.
  Camera presets `B.cams.wide / front / roof / gate / entry / ffwin / stairwin / sun / stacks / board / plinth`.
- `_say.js`: `say(env, a, kicker, line1, line2)` dark-glass card on the left third; `chip(env, text, [x, y, z], a, bg)` tag anchored to a plan point; `win(env, t, a, b)`.
- RULES: no sizes, frontage widths, sunshade depths, fin sizes, temperatures, prices, brands or durability figures. Structural, shade and finish points say
  "ask / confirm with your engineer". Orange = the one idea per moment, red = mistakes, teal = the fix. Links to Y18 once (ch5).
