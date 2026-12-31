# Y27 chapter modules (How to generate real estate leads — Dealer Desk, business guidance)

Same contract as the Y11–Y14 READMEs (`../../y01/chapters/README.md`, `../../y10/chapters/README.md` for the flicker rules). Palette M01 Navy studio (`kit/navy.js`),
depth drift + chapter sweeps (full.js). **3D-first**: every prop is a 3D object on the tile; 2D is one short headline card (`_hl.js`) + tags anchored with `env.scr`.
- `env.A` = `buildAgent(W)` from `kit/agent.js` (Y13, read-only): `houses.A/B`, `desk`, `clients` (burst ring in ch0), `locality` (faint patch in ch2).
- `env.LD` = `buildLeads(W)` from `kit/leads27.js`: `pins.A/B/N3` (set(p, state, pulse)), `shop`, `trio`, `arcs.A1/S1/T1/N3` (orange tubes, set(p, thanks)),
  `content` (local-content board: chans, ideaP, split, lit, collapse), `cal` (follow-up calendar: flips per cube, lit), `tracker` (rows, sweep, hiA, lock), `loop`, `area`,
  `cards[0..7]` (floating slabs; paint with `face(...)` exported by the kit), `cams`.
- `_base.js`: resting states of the four stations so later chapters show the system building up.
- RULES: no lead, conversion, income or commission numbers; no "post X times" rules; no platform names, logos or real app screens; honest methods only
  (no bought lists, no spam, privacy respected).
