// Y19 chapter 6 — Close (S6_1–S6_2). The compass turns once; the door glows softly; a three-line recap: side → road, spot → consultant, details → architect.
import { card, SOFT, TEAL } from './_y19.js';
export default (env) => {
  const { U, tl, O, E, HOLD, BRAND, INK, T } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { side: w('S6_1', 'side'), road: w('S6_1', 'road'), spot: w('S6_1', 'spot'), cons: w('S6_1', 'consultant'), details: w('S6_1', 'details'), arch: w('S6_1', 'architect'), s2: tl.start('S6_2'), trad: w('S6_2', 'tradition'), every: w('S6_2', 'every') };
  const C = E.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 17, yaw: -0.4, fx: 8, fy: 12 })), HOLD(B.s2 + 0.2, Object.assign({}, C.wide, { s: 16, yaw: -0.55, fx: 8, fy: 12 })), HOLD(to, Object.assign({}, C.wide, { s: 14.5, yaw: -0.62, fx: 8, fy: 12 }))];
  const inWin = (t) => t >= from && t < to + 0.5;
  function update(t) { if (!inWin(t)) return; E.compass.set(P(t, from, from + 1.2));
    E.compass.north(0, 2 * Math.PI * env.smooth(P(t, B.side - 0.3, B.road + 1.4)));
    E.door.set(9.75, 3.5, 1); E.door.open(0.1); E.door.glow(0.35 + 0.25 * Math.sin((t - from) * 2.2)); E.door.lamp(P(t, B.s2 - 0.3, B.s2 + 0.3)); E.glowPool.set(0.5 * P(t, B.s2 - 0.3, B.s2 + 0.3), BRAND.orange, 9.75, 7);
    E.path.set(P(t, B.trad - 0.4, B.every + 0.4), E.path.route(15, 9.75, 10), BRAND.orange); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to - 0.2);
    const rows = [['The side', 'your road', B.side], ['The spot', 'your consultant', B.spot], ['The details', 'your architect', B.details]];
    const a = P(t, B.side - 0.4, B.side) * f; if (a <= 0.01) return; const n = rows.filter((r) => t > r[2] - 0.3).length; env.card(70, 300, 640, 84 + 70 * n, a); O.text('CHOOSE', 110, 344, 22, SOFT, 800, 'left', a, 'Inter', 6);
    rows.forEach(([l, r, t0], i) => { const k = P(t, t0 - 0.3, t0) * a; if (k <= 0) return; const y = 410 + i * 70; O.text(l, 110, y, 44, INK, 700, 'left', k, 'Cormorant'); O.text('\u2192  ' + r, 330, y, 44, i === n - 1 ? BRAND.orange : TEAL, 700, 'left', k, 'Cormorant'); }); }
  return { from, to, keys, update, draw, words: ['side', 'road', 'spot', 'consultant', 'details', 'architect', 'tradition'] };
};
