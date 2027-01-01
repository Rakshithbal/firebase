# Y63 chapter modules (Red brick, fly-ash brick or AAC block · Honest Compare, compare by type, no brands; review: engineer)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y61/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.C` = `buildWalling(W)` from `kit/walling63.js`: `samples[3]` (red, fly-ash, AAC: `set({show, build, hi, hiCol, heat, flash, thick, plaster, plasterGlow, chan, fill, bed, bedGlow, unit, unitGlow})`, `top`, `face(u, v)`, `base`),
  `loose[3].set({show, glow, glowCol, split})` (AAC splits to an air-pocket face), `makers.set({t, flame, ash, press, steam})`, `scale.set({show, stacks[3], needle})` (dial has no numbers),
  `frame.set({t, show, rise, walls[3], hi[3], hiCol, load, foot, swap, roof, roofGlow, shade, shadeGlow, breeze, crack, mesh, plaster})` + `bays[i].mid`, `crackAt`, `winAt`, `roofAt`, `colAt(i)`,
  `sun.set({show, arc, low, t, heat[3], dusk})`, `rain.set({t, a})`, `fixings.set({geyser, cabinet, teal})`, `tray.set({show, dip})`, `pallet.set({show, tick, flag})`,
  `drawing` (set(p, roll) + redraw(key, glow): SAMPLE drawing with a blank "[ from your engineer ]" wall-type box), `checklist` (set + redraw), `cams`, `at`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point, `tick`, `cross`).
- Chapters: ch0 opening · ch1 what each one is · ch2 weight and the structure · ch3 heat and comfort · ch4 laying, cutting and fixing · ch5 water, plaster and cracks · ch6 close.
- RULES: compare by TYPE, never brands; no logos. No prices, unit sizes, weights, densities, strengths, thermal values, joint or wall thicknesses, curing days or percentages on screen — all [VERIFY: engineer].
  Unit proportions in 3D are exaggerated for reading (not to scale); size tags say only "smaller / larger". One orange idea per moment, red only for the mistake, teal for the fix.
