# Y69 chapter modules (Mother deed and sale deed red flags · Paper Trail; review: Advocate (legal), sub-registrar office / revenue department for record checks)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` and `../../y57/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.G` = `buildDeedChain(W)` from `kit/deedchain69.js` (imports painters read-only from `kit/ec44.js`): `outline`, `plot` (set(p, teal), top(), edgeR()), `extra` (red strip beside the plot; set(p, pulse), at()),
  `marker` (survey marker with a blank plate; set(p, split), top(), plate()), `deeds[6]` (the title chain, 0 = oldest far back-right, 5 = the seller's sale deed behind the plot;
  `plinthSet(p, badge)`, `set(p, {from, to, fromHL, toHL (0/1 teal/2 red), fromOff, big, kind}, {pos, lift, scale, glow, glowCol, rotY, drop, alpha, color})`, `at(u, v)`, `top()`, `plinth()`, `kind`, `base`),
  `segs[5]` (chain links between deed j and j+1; set(p, state 0/1 teal/2 red-broken, k), mid()), `dotLine` (set(p, a, b, colour)), `office` (sub-registrar office block; set(p, lamp), top(), door()),
  `desk` (advocate check desk, no person; surface(), top()), `folder` (teal TITLE PAPERS; set(p, pos, open, rotY, fill)), `magnifier`, `pawn` (faceless ghost pawn; set(p, pos, flicker)),
  `cards[6]` (portrait) + `wide[4]` (landscape) 3D cards (paint(key, fn), set(p, [x,y,z], {w, rotY, tilt, roll, color, alpha, scale, drop}), top(), at(u, v)) with painters `paint.{doc, msg, ghost, token, opinion}`, `SLOT(i)`, `cams`.
- Chain order and kinds: A→B sale · B→C inheritance · C→D partition (the missing link in ch3) · D→E gift · E→F sale · F→Seller sale. Name mismatch (ch4) between deed 3 TO and deed 4 FROM; boundary mismatch on deed 5.
- Frame defaults (full.js sceneAt): tile outline, plot + pegs, survey marker, office block, advocate desk; from ch1 the whole chain on its plinths (badges from S2_5). Chapters override in update(t); the last set() in a frame wins.
- `_ui.js`: shared 2D helpers (`note`, `chip`, `pill`, `tick`, `cross`).
- RULES: general information, not legal advice. NO fees, years to check, timelines, section numbers, survey numbers, real portal / office / person names, logos, faces or real maps.
  Every document is blank and says "SAMPLE · NOT A REAL DOCUMENT"; names are placeholders. Legal statements are [VERIFY: advocate]; survey-number papers [VERIFY: revenue department]; the close says "confirm with an advocate".
  One orange idea per moment, red only for problems (missing link, broken chain, name / boundary mismatch, another claim, locked token), teal for the fixes and checks.
