# Y53 chapter modules (Contractor-hiring mistakes to avoid; review: Engineer for site visits, scope, check points; advocate for agreement, advance, delays)

Same contract and style as `../../y01/chapters/README.md`, `../../y21/chapters/README.md` and `../../y42/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
`full.js` multiplies every camera key's `s` by `ZOOM = 1.85` (the kit cams are written in a wide unit).
- `env.S` = `buildContractor(W)` from `kit/contractor53.js`: `house.set(g, red)` (g 0..5 as budget42; 2.5 = columns + brick walls, no slab; `top()`),
  `site.set(a, path, fin, run, detail, [3 highlight rings])` (dotted path, two finished houses, running site with bags/cover, drawing sleeve, helmet; `A`, `Bh`, `run`, `bags`, `sleeve`, `helm`, `hi[3]`),
  `photo.set(p, flip, red)`, `questions.set([3])`, `ccards[3]` (boards, `redraw(key, n)`), `vague.set(p, split, red)`, `ctype.set(p, turn)`, boards `scope` (redraw(key, {n, hl})), `drawing`, `split`, `calendar`,
  `advTag`, `clip` (redraw(key, n)), `diary` (redraw(key, n)), `dphoto`, `change` (redraw(key, tick1, tick2)), `delay`, `checklist` — all `set(p, ux, offset, drop)` + `tint(tone, k)`;
  `items.set([6])`, `strip.set(a, teal[5], lamps[5])` (stepped payment ladder; `lamp(i)`, `pad`), `tokens.set([[x, y, idx, tone, k, hop] ×6])`, `money.set(level, tone, k, alpha, pos, spill)` (blank coin-disc advance),
  `receipts.set(n)`, `pipes.set(a, cover, red)`, `holds.set(a, [[amber, teal] ×4])` (`at(i)`, `name`), `torch.set(a, x, y)`, `bubble.set([3], red)`, `promise.set(k, red, fade)`, `sig.set(a)`,
  `sample.set(a, spin, swap, ok)`, `markers.each([5])`, `cams`, `at`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: no amounts, advance sizes, percentages, payment-stage shares, rates, timelines, contract clauses or statistics on screen. Advance "[agree with your engineer]";
  structural changes "[confirm with your engineer / local authority]"; delays / stopping "ask your advocate". One orange idea per moment, red only for mistakes, teal for fixes.
