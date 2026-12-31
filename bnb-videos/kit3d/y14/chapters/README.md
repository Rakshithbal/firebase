# Y14 chapter modules (How to get real estate leads from Instagram — Dealer Desk, business guidance)

Same contract as the Y11–Y13 READMEs. Palette M01 Navy studio (`kit/navy.js`), depth drift + chapter sweeps (full.js). **3D-first**: the props are 3D objects.
- `env.PH` = `buildPhone(W)` from `kit/phone.js`: `house`, `phone` (set(p), paint(key, fn) = live 540×1080 screen canvas, at(u, v) → plan point),
  `cards[0..9]` (floating 3D slabs: set(p, [x,y,z], {w,h,rotY,tilt,roll,scale,color}), paint(key, fn) = 512×512 face), `pin` (set(p, pulse)), `link`, cams.
- `_screen.js`: generic screen painters (home, profile(k), grid(n), chat(s, ignored)) and the card `face(...)` painter (kinds: text, walk, check, map, cal; strike).
  No real app look, no logos or platform icons.
- `_hl.js`: the short headline card (kicker + one line). Cards are repainted only when their key changes (keep keys stable per state).
- RULES: no follower, lead, reach or income numbers; honest methods only (no fake followers, no spam, privacy respected, owner's permission before filming).
