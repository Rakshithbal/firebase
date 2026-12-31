// Y29 part 0 — OPENING (0 – S1_1). L1: the sand plot draws in, the family house builds on "family" (orange tag), the small unit builds beside it
// on "small" (sky tag "to rent out"); L2 "steady income" / "parents one day" chips; L3 "added later": a red walking arrow cuts across the family
// verandah + parking to the unit, "past your bedroom window" tag; L4: the arrow reroutes in teal along the boundary path through the small gate,
// the title card lands ("House plan · Rental portion", "Rental portion" in orange) and five topic chips pop on their words.
import { W } from './_ui.js';
import { chip, TEAL, RED } from './_r.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, R, O, ctx, INK, K } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const B = { fam: w('L1', 'family'), small: w('L1', 'small'), rent: w('L1', 'rent'), plot: w('L1', 'plot'), inc: w('L2', 'income'), par: w('L2', 'parents'),
    start: w('L3', 'start'), later: w('L3', 'later'), ten: w('L3', 'tenant'), win: w('L3', 'window'),
    why: w('L4', 'why'), ent: w('L4', 'entry'), serv: w('L4', 'services'), str: w('L4', 'structure'), appr: w('L4', 'approvals') };
  const TITLE = L4 + 0.2, { famS, rentS } = R.homes;
  const C = R.cams;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 13.5, yaw: -0.85 })), HOLD(L2 - 0.4, Object.assign({}, C.hero, { s: 14.5, yaw: -0.66 })),
    HOLD(L3 + 0.6, Object.assign({}, C.front, { s: 19, fx: 16, fy: 9 })), HOLD(L4 - 0.4, Object.assign({}, C.front, { s: 19.5, yaw: -0.5, fx: 16, fy: 9 })),
    HOLD(L4 + 1.0, Object.assign({}, C.hero, { s: 12.5, ty: 330, tx: 960, fz: 4 })), HOLD(to + 0.4, Object.assign({}, C.hero, { s: 12.8, ty: 330, tx: 960, yaw: -0.44, fz: 4 }))];
  const badA = (t) => P(t, B.later - 0.2, B.later + 0.3) * (1 - P(t, L4 - 0.3, L4 + 0.2));
  const goodA = (t) => P(t, L4 - 0.1, L4 + 0.5);
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    K.plot.set(P(t, 0.1, 1.6)); R.gate.set(P(t, 0.4, 1.4));
    famS.set(P(t, B.fam - 0.6, B.fam + 0.9)); rentS.set(P(t, B.small - 0.3, B.small + 1.0)); R.yard.set(P(t, B.fam, B.fam + 1.2));
    famS.tint(R.FAM, P(t, B.fam, B.fam + 0.4) * (1 - P(t, L3 - 0.3, L3 + 0.3))); rentS.tint(R.RENT, P(t, B.rent - 0.2, B.rent + 0.3));
    const b = badA(t); if (b > 0) { R.walks.bad.set(b, t * 0.12, RED, P(t, B.later, B.win + 0.3)); R.yard.warn(b * P(t, B.ten - 0.3, B.ten + 0.3)); famS.winGlow(4, RED, b * P(t, B.win - 0.3, B.win + 0.2)); }
    const g = goodA(t); if (g > 0) { R.path.set('side', g); R.path.glow(g); R.gate.open(P(t, L4, L4 + 0.6)); R.gate.glow(g); R.walks.side.set(g * (1 - P(t, to - 0.5, to)), t * 0.12, TEAL, P(t, L4, L4 + 1.2)); }
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const la = 1 - P(t, L3 - 0.3, L3);
    chip(env, 'your family', [famS.top[0], famS.top[1], 12], BRAND.orange, P(t, B.fam, B.fam + 0.3) * la, 26);
    chip(env, 'to rent out', [rentS.top[0], rentS.top[1], 12], '#2F5F92', P(t, B.rent, B.rent + 0.3) * la * (1 - P(t, B.inc - 0.4, B.inc - 0.1)), 26);
    const ia = P(t, B.inc - 0.2, B.inc + 0.2) * (1 - P(t, L3 - 0.3, L3));
    chip(env, 'steady income', [rentS.top[0], rentS.top[1], 17], '#1E9C8C', ia * (1 - P(t, B.par - 0.3, B.par)), 24);
    chip(env, 'or your parents, one day', [rentS.top[0], rentS.top[1], 17], BRAND.orange, P(t, B.par - 0.2, B.par + 0.2) * (1 - P(t, L3 - 0.3, L3)), 24);
    const ba = P(t, B.start - 0.6, B.start - 0.2) * (1 - P(t, L4 - 0.3, L4));
    if (ba > 0.01) { env.card(70, 290, 560, 190, ba); O.text('ADDED LATER', 110, 336, 20, '#FFB37E', 800, 'left', ba, 'Inter', 4);
      O.text('a tenant walks past', 110, 392, 42, '#FFD2CA', 700, 'left', ba * (0.28 + 0.72 * P(t, B.ten - 0.3, B.ten)), 'Cormorant'); O.text('your bedroom window', 110, 440, 42, '#FFD2CA', 700, 'left', ba * (0.28 + 0.72 * P(t, B.win - 0.3, B.win)), 'Cormorant'); }
    chip(env, 'past your window \u2715', [19.5, 13.5, 7.5], RED, P(t, B.win - 0.1, B.win + 0.25) * (1 - P(t, L4 - 0.3, L4)), 24);
    chip(env, 'its own path', [25.2, 9, 2.5], '#1E9C8C', P(t, L4 + 0.2, L4 + 0.6) * (1 - P(t, TITLE + 0.4, TITLE + 0.8)), 24);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(410, 640, 1100, 240, 1);
      const a = U.prog(t, TITLE + 0.03, TITLE + 0.15), e = U.prog(t, TITLE + 0.05, TITLE + 0.45), sc = U.lerp(1.25, 1, U.easeOut(e));
      ctx.save(); ctx.translate(960, 715); ctx.scale(sc, sc); ctx.globalAlpha *= a; ctx.font = '700 76px "Cormorant"'; ctx.textBaseline = 'middle'; const s1 = 'House plan \u00B7 ', s2 = 'Rental portion';
      const w1 = ctx.measureText(s1).width, w2 = ctx.measureText(s2).width, x0 = -(w1 + w2) / 2; ctx.textAlign = 'left'; ctx.shadowColor = 'rgba(0,40,45,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6;
      ctx.fillStyle = INK; ctx.fillText(s1, x0, 0); ctx.fillStyle = BRAND.orange; ctx.fillText(s2, x0 + w1, 0); ctx.restore();
      const e2 = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 240 * e2, 762, 480 * e2, 6); ctx.restore();
      [['why plan one', B.why], ['entry', B.ent], ['services', B.serv], ['structure', B.str], ['approvals', B.appr]].forEach(([s, t0], i) => { const k = P(t, t0 - 0.1, t0 + 0.25) * ta;
        O.tag(s, 580 + i * 190, 825, 22, '#fff', i === 0 ? BRAND.orange : '#2F5F92', k, U.backOut(Math.min(1, k))); }); }
  }
  return { from, to, keys, update, draw, words: ['family', 'small', 'rent', 'income', 'parents', 'later', 'tenant', 'window'] };
}
