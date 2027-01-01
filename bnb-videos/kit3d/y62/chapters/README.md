# Y62 chapter modules (CPVC, uPVC or PPR pipes — which goes where · compare by type, no brands; review: Plumber / engineer)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y35/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.C` = `buildPipes(W)` from `kit/pipes62.js`: G+1 house cut-away (`house.set(p)` rise), pipe runs `lines.{hot, cold, out, drain}` (`set(p)` draws, `look(glow, dim)`, `.at` anchor points),
  `lines.all(p)` + `lines.look([g×4], [d×4])`, `outAll.set(p)` (outdoor line + trench pipe), `out.uv(k)` (exposed pipe red/chalky), `cover.set(p)` (teal sleeves), `trench.set({depth, bedA, back, crack, red})`,
  `chamber.lid(k)`, `geyser.set(p, x, run, glow)`, `samples.{cpvc, upvc, ppr, drain}.set(p, glow)` + `.print(k)`, `mag.set(p, at)`, `sagRig.set({p, heat, droop, drip, fix, t})`, `sun.set(p, arc, camera)`,
  `vehicle.set(p, x)`, joint stations `solvent.set({p, cut, clean, coatK, push, glow})`, `fusion.set({p, tool, heat, press, glow})`, `adapter.set({p, tape, bad, fit})`, `gauge.set(p, needle, drip, t)`,
  `tiles.set(stack, wall)`, `bundle.set(p)`, boards `question` / `drawing` / `section` / `phone` / `folder` / `order` / `checklist` (set + redraw), `cams`, `at`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third — in Y62 the first line always shows with its card; `chip` = tag anchored to a 3D point, `tick`, `cross`).
- RULES: compare by TYPE, never brands; no logos; all sample labels are type names only. No prices, pressure or temperature ratings, pipe sizes, classes, test pressures or durations, setting times,
  burial depths or slope figures on screen — all [VERIFY: plumber / engineer]. The gauge dial has no numbers. One orange idea per moment, red only for the mistake, teal for the fix.
