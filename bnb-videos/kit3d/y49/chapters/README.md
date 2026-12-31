# Y49 chapter modules (Concrete calculator — how it works; review: BNB tool owner confirms the method and grade list; optional light engineer check of the wording)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md`, `../../y22/chapters/README.md` and `../../y34/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
Review helper: `full.html?cam=<name>` frames one of the kit cameras whenever no chapter key is active.
- `env.C` = `buildConcreteCalc(W)` from `kit/concretecalc49.js`: `slab` (set(fill, glow, crack, color)), `column` (set(fill, glow, color)), boards `stands.m20` / `stands.m25` (grade stands with blank recipe rows; redraw(key, highlight)),
  `drawing` (SAMPLE structural drawing; redraw(key, calloutsOn)), `tags.slab` / `tags.column` (floating "GRADE · from your drawing" tags; set(a, flight)), `tapes.{sLen,sWid,sThk,cW,cH}`,
  `volume` (set(a, rise, dry, wetA): wet block slab → front yard + teal dry ghost), `split` (set(a, slice, apart, shrink): the dry block as cement / sand / stone bands), `piles` (set([a0,a1,a2], { k, ghost, short, glow:[i,k,col] })),
  `water` (set(a, 'slab'|'yard', scale): blue ribbon), `bags` (set(n): unbranded bags where the cement pile was), `mixer` (set(a, roll): generic drum), `measure` (set(a, fill, tealRims, heap, red)),
  `bucket` (set(a, tip, lift, teal)), board `calc` (redraw(key, activeField, done, results)), `cams`, `at` (anchor dims).
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–3 lines on the left third, `chip` = tag anchored to a 3D point).
- Chapters: ch0 Opening · ch1 Grades · ch2 Dry volume · ch3 The split · ch4 Bags · ch5 Checks on site · ch6 Close (+ end card).
- RULES: grade names M20 / M25 only. No strengths, mix ratios, dry-volume factor, bag counts, water amounts, curing days, prices or worked examples; every value reads
  "from your drawing", "you enter", "calculated", "your unit" or "ask your engineer / supplier". The stand recipes show blank rows ("—"); only the cement band is thicker on the richer grade.
  One orange idea per moment, red only for mistakes (shovelled heap, extra-water bucket, crack), teal for fixes (measuring boxes, engineer's mix, dry volume).
