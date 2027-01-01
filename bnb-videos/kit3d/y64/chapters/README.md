# Y64 chapter modules (River sand or M-sand — what to use where; Honest Compare, sand only; review: Engineer)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y48/chapters/README.md` (Y23 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.S` = `buildSand(W)` from `kit/sand64.js`. The kit root is dropped by `S.Z0 = −1.22` onto the tile top (z = 0 is the plot surface); `full.js` projects chips with `WL(x, y, z + S.Z0)` and aims the camera at `fz + S.Z0`.
  Props: `heapR` / `heapM` / `dump1` / `dump2` / `jobHeaps[3]` / `crHeap` (set(a, x, y, z, squash, glow, glowCol)), `jobRings[3]`, `stakeR` / `stakeM`, `river` (set(a, x, y, t)),
  `crusher` (set(a, x, y, t, run, spray, out)), `magR` / `magM` (set(a, x, y, z, rot, glow)), `trayR` / `trayM` (set(a, x, y, flow, red, wet)), `jug` (set(a, x, y, z, tip)),
  `jarA` / `jarB` (set(a, x, y, {t, fill, wat, shk, settle, silt, hl, red})), `sieve` (set(a, x, y, z, t, dust, floor)), `jobBoards[3]` (board: set(p, x, y, rot, glow, glowCol) + redraw(key, tag, 'ok')),
  `builds[3]` (slab · brick wall · plastered panel), `arcs[3]` (set(a, p0, p1, grow, h)), `truck` (set(a, x, y, drive, tip, load, leave)), `junk`, `mud`, `base`, `drain`, `checklist`, `heaps()`, `LAY`, `cams`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- Chapters: ch0 opening (heaps, truck with blank name, jar, title) · ch1 where each comes from (riverbed, crusher, local rules card) · ch2 grains and the mix (magnifiers, trays, water jug mistake) · ch3 jar check (sieve dust, jar settles, thick layer red) · ch4 which sand for which job (boards, builds, one heap red vs three heaps teal) · ch5 check every load (truck tips, stones/root, jar, mud vs clean base) · ch6 close (checklist).
- RULES: no brands, suppliers, prices or "cheaper" claims, grading zones, particle sizes, silt percentages, mix ratios, water amounts or sand-mining rules anywhere. Job tags say "[sand type] from your engineer"; the truck name board is blank.
  One orange idea per moment, red only for mistakes, teal for fixes. Flicker: decals ≥ 0.05 ft proud with polygonOffset; jar layers use different radii.
