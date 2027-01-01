# Y68 chapter modules (Before the final payment — the handover snag list; review: engineer for cracks, damp, water tests, finishes; licensed electrician for the electrical checks; advocate for the holdback and defect-fixing wording)

Same contract and style as `../../y01/chapters/README.md`, `../../y42/chapters/README.md` and `../../y53/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
`full.js` multiplies every camera key's `s` by `ZOOM = 1.85` (the kit cams are written in a wide unit). Interior framings use a low `pitch` (≈ 0.4–0.55, i.e. a high camera) so the cut-away walls don't hide the floors.
- `env.S` = `buildHandover(W)` from `kit/handover68.js`: `house` (room anchors), `roof.set(up, hinge, water, damp, fixed)` (lift away / open like a lid; terrace water to the outlet; ceiling damp; `outlet`, `underside`),
  `snag` (easel board: `redraw(key, rows, ticks, who)`), `keys.set(a, toHook, [[tone, k] ×3], swing)`, `tray.set(a, [5 hops])`, `token.set(a, fly, glass, lift, tone, k)`,
  `fl.set(coin, rings, sticker, chip, joint)` (`hollow`, `chip`, `joint`, `tile(i, j)`), `wall.set(crack, red, damp, red, drips, red, splash, red, fixed[4])`, `door.set(open, drop, arc, tone)`,
  `win.set(slide, judder, grit, crack, gap, seal, rainU)`, `water.set({fill, taps[4], dripU, dripTone, bucket, showBucket, flow, mode, drainRing, pump, geyser})`,
  `elec.set({lights, fans, socks, lampAt, lampK, lampTone, plateTilt, dbOpen, dbN, bell, out})`, boards `wiring`, `agree` (redraw(key, t1, t2)), `folder.set(a, [4])`, `pins.set({id: [k, teal]})`, `cams`, `at`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point). `_snag.js`: the running snag list (`pins(env, n, teal)`, `scene(env, rows, ticks, who)`).
- RULES: no crack widths, slopes, pressures, holdback amounts or percentages, defect periods, timelines or statistics on screen. Cracks "[ask your engineer]";
  electrical tests "tested by your electrician"; holdback "many owners agree…", "[held until snags are fixed]"; after move-in "ask your advocate". One orange idea per moment, red only for snags, teal for fixes.
