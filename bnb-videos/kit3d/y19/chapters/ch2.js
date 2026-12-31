// Y19 chapter 2 — Directions: parts of a side (S2_1–S2_5). The compass turns; the road-side wall's frontage splits into equal segments drawn on the
// sand (no labels, no counts); some glow orange (an illustration only, not a chart); the compass turns the road to south, then west — "not a problem by
// itself"; a red chip crosses out "a chart from online"; a 3D signboard rises: "Ask your consultant to mark it"; the door marker slides into a lit part.
import { card, chip, SOFT, RED } from './_y19.js';
export default (env) => {
  const { U, tl, O, E, HOLD, BRAND, INK, ctx } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { whole: w('S2_1', 'whole'), equally: w('S2_1', 'equally'), s2: tl.start('S2_2'), divide: w('S2_2', 'divide'), parts: w('S2_2', 'parts'), pref: w('S2_2', 'preferred'),
    s3: tl.start('S2_3'), south: w('S2_3', 'southfacing'), west: w('S2_3', 'westfacing'), problem: w('S2_3', 'problem'), matters: w('S2_3', 'matters'), part: w('S2_3', 'part'),
    s4: tl.start('S2_4'), differ: w('S2_4', 'differ'), chart: w('S2_4', 'chart'), online: w('S2_4', 'online'), s5: tl.start('S2_5'), mark: w('S2_5', 'mark'), actual: w('S2_5', 'actual') };
  const C = E.cams; const LIT = [2, 3, 6];
  const keys = [HOLD(from + 1.0, Object.assign({}, C.wide, { s: 16, yaw: -0.5 })), HOLD(B.s2 - 0.3, Object.assign({}, C.wide, { s: 16.5, yaw: -0.44 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.top, { s: 20 })), HOLD(B.s3 - 0.2, Object.assign({}, C.top, { s: 21, yaw: -0.2 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.wide, { s: 15.5, yaw: -0.7, fx: 7, fy: 10 })), HOLD(B.s4 + 0.2, Object.assign({}, C.wide, { s: 16, yaw: -0.64, fx: 7, fy: 10 })),
    HOLD(B.s5 + 0.3, Object.assign({}, C.front, { s: 27, yaw: -0.22, pitch: 0.82, fx: 18, fy: 3, fz: 4.5 })), HOLD(to + 0.4, Object.assign({}, C.front, { s: 28, yaw: -0.28, pitch: 0.82, fx: 18, fy: 3, fz: 4.5 }))];
  const inWin = (t) => t >= from && t < to;
  // road-side direction shown by the compass: east → (south on "south-facing") → (west on "west-facing") → back to east for the consultant
  const northAt = (t) => { const s = env.smooth(P(t, B.south - 0.3, B.south + 0.6)), wv = env.smooth(P(t, B.west - 0.3, B.west + 0.6)), back = env.smooth(P(t, B.s4 - 0.2, B.s4 + 0.9));
    return U.lerp(U.lerp(U.lerp(0, Math.PI / 2, s), Math.PI, wv), 0, back); };
  function update(t) { if (!inWin(t)) return;
    E.compass.north(northAt(t), 0.5 * Math.sin(Math.PI * P(t, from + 0.6, from + 3.4)));
    const sg = P(t, B.divide - 0.3, B.parts + 0.6) * (1 - P(t, to - 0.6, to)); E.segments.set(sg);
    LIT.forEach((i, k) => E.segments.glow(i, P(t, B.pref - 0.2 + k * 0.25, B.pref + 0.3 + k * 0.25) * (1 - 0.6 * P(t, B.s4, B.s4 + 0.4) * (i === 3 ? 0 : 1)) * (1 - P(t, to - 0.6, to))));
    const m = P(t, B.mark - 0.4, B.mark + 0.8); const dx = U.lerp(9.75, E.segments.centre(3), env.smooth(m));
    E.door.set(dx, 3.5, 1); E.door.open(0.08 + 1.3 * P(t, B.mark - 0.6, B.mark - 0.2)); E.door.marker(P(t, B.mark - 0.6, B.mark - 0.2));
    E.sign.set(P(t, B.s5 - 0.3, B.s5 + 0.5), 'consultant', 23.6, 1.5, 0.4);
    E.glowPool.set(0.5 * P(t, B.part - 0.3, B.part + 0.3) * (1 - P(t, B.s4, B.s4 + 0.5)), BRAND.orange, E.segments.centre(3), 6); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 2, 'Directions', from + 0.4);
    const a1 = P(t, B.whole - 0.2, B.whole + 0.2) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'TRADITIONAL GUIDANCE', ['A side is split into parts', ['some are preferred for the door', BRAND.orange]], a1 * P(t, from + 3.0, from + 3.4), { size: 42 });
    chip(env, 'illustration only', [14, 1.2, 0.1], P(t, B.pref, B.pref + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), '#4A5F7A', -60, 22);
    const dir = t < B.west - 0.1 ? 'south-facing' : 'west-facing';
    const a2 = P(t, B.south - 0.2, B.south + 0.2) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'IN THIS VIEW', ['A ' + dir + ' plot', ['is not a problem by itself', BRAND.orange]], a2, { size: 44 });
    chip(env, 'road side', [15, -8, 0], a2, BRAND.orange, -70, 24);
    const a3 = P(t, B.differ - 0.3, B.differ + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    if (a3 > 0.01) { card(env, 'DETAILS DIFFER', ['between traditions', 'and consultants'], a3, { size: 44 }); const a4 = P(t, B.chart - 0.2, B.chart + 0.2) * a3; O.tag('a chart from online', 360, 560, 28, '#fff', RED, a4, U.backOut(Math.min(1, a4)));
      const k = P(t, B.online, B.online + 0.4) * a3; if (k > 0) { ctx.save(); ctx.globalAlpha *= a3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(190, 560); ctx.lineTo(190 + 340 * k, 560); ctx.stroke(); ctx.restore(); } }
    chip(env, 'preferred part · marked on your plot', [E.segments.centre(3), 3.3, 0.1], P(t, B.actual - 0.2, B.actual + 0.3) * f, BRAND.orange, -70, 22); }
  return { from, to, keys, update, draw, words: ['side', 'parts', 'preferred', 'southfacing', 'westfacing', 'problem', 'part', 'chart', 'online', 'consultant', 'mark', 'actual'] };
};
