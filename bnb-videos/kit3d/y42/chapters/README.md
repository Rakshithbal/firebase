# Y42 chapter modules (Budget mistakes during construction; review: Engineer, advocate for the agreement wording)

Same contract and style as `../../y01/chapters/README.md` and `../../y21/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
`full.js` multiplies every camera key's `s` by `ZOOM = 1.85` (the kit cams are written in a wide unit).
- `env.S` = `buildBudget(W)` from `kit/budget42.js`: `house.set(g, red)` (g 0..5: footings · plinth · columns + brick walls · slab + starter bars · plaster/windows/parapet; `top()`),
  `money.set(level, tone, k, gauge, alpha)` (blank coin-disc stack + glass gauge bar; `top()`, `gaugeTop()`), `leak.set(p)`, `jar.set(a, fill, emptyRed, glow, tagA)` + `jar.flow(k, to)`,
  boards `estimate` (redraw(key, {n, single, gaps, qty})), `split`, `drawing`, `bill`, `change` (redraw(key, tick1, tick2)), `ledger`, `checklist`, `held`, `surprises[4]` —
  all `set(p, ux, offset, drop)` + `tint(tone, k)`; `total.set(p, split, red)`, `items.set([5])`, `strip.set(a, teal[5], lamps[5])`, `tokens.set([[x, y, idx, tone, k, hop] ×6])`,
  `receipts.set(n)`, `bubble.set([3])`, `sig.set(a)`, `folder.set(a)`, `slip.set(p)`, `bars.set(a, spent[5], tone[5])`, `markers.each([5])`, `cams`, `at`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: no amounts, currency figures, rates per square foot, contingency/overrun percentages, payment-stage shares or statistics on screen. Contingency = "a margin your engineer suggests";
  held-back amount "[how much: ask your engineer / advocate]"; structural changes "[confirm with your engineer / local authority]". One orange idea per moment, red only for mistakes, teal for fixes.
