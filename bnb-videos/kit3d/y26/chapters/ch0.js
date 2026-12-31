// Y26 part 0 — OPENING (0 – ~24.5 s). The materials yard rises on the tile; a generic phone rises with a search screen; a search ripple runs
// out from a house across the town; three question bubbles (nearby · stock · deliver); L3 two other shop pins light up on the neighbouring
// blocks while this yard has none (not found); L4 this shop's orange pin drops, five step cards fan out; title "Selling online as a dealer".
import { W } from './_ui.js'; import { search, face } from './_screen.js'; import { hl } from './_hl.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, D, O, ctx } = env; const w = W(env), P = U.prog, S = D.S, C = D.cams;
  const from = 0, to = tl.start('S1_1') - 0.4, L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tPhone = w('L1', 'phone'), tSearch = w('L1', 'search'), Q = [["who's\nnearby?", w('L2', "who's")], ['what do\nthey stock?', w('L2', 'stock')], ['do they\ndeliver?', w('L2', 'deliver')]];
  const tShow = w('L3', 'show'), tSome = w('L3', 'someone');
  const STEPS = [['why online', w('L4', 'online')], ['catalogue', w('L4', 'catalogue')], ['profile', w('L4', 'profile')], ['replies', w('L4', 'quickly')], ['delivery', w('L4', 'delivery')]];
  const TITLE = STEPS[4][1] + 0.7;
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 14.5 })), HOLD(tPhone - 0.6, Object.assign({}, C.wide, { s: 15.5, yaw: -0.46 })), HOLD(tPhone + 0.8, Object.assign({}, C.front, { s: 32, fx: 13, fy: 11, fz: 13, tx: 1180, ty: 580 })), HOLD(L3 - 0.3, Object.assign({}, C.front, { s: 32, fx: 13, fy: 11, fz: 13, tx: 1180, ty: 580, yaw: -0.34 })),
    HOLD(L3 + 1.1, C.town), HOLD(L4 + 1.0, Object.assign({}, C.town, { s: 16.5, yaw: -0.42, fz: 3 })), HOLD(STEPS[0][1] + 0.4, Object.assign({}, C.front, { s: 27, fx: 15, fy: 10, fz: 15, tx: 1250, ty: 560 })), HOLD(TITLE - 0.2, Object.assign({}, C.front, { s: 27, fx: 15, fy: 10, fz: 15, tx: 1230, ty: 560, yaw: -0.36 })), HOLD(to + 0.4, Object.assign({}, C.wide, { fz: 8, ty: 470, pitch: 0.98, yaw: -0.44 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    S.shop.set(P(t, 0.2, 1.4)); S.yard.set(P(t, 0.5, 2.2)); S.house.set(4 * P(t, 0.4, 1.8)); S.houses.B.set(P(t, 0.7, 1.9)); S.houses.C.set(P(t, 0.9, 2.1));
    D.phone.set(P(t, tPhone - 0.8, tPhone + 0.1)); const mine = t > L4 + 0.4 ? 1 : 0, k = t > tSearch ? 3 : 0; D.phone.paint('s' + k + mine, (x, W2, H2) => search(x, W2, H2, k, mine));
    D.ripple.set(0, P(t, tSearch, tSearch + 2.6), [S.house.door[0], S.house.door[1], 0], BRAND.orange, 46);
    D.ripple.set(1, P(t, tSearch + 0.8, tSearch + 3.4), [S.house.door[0], S.house.door[1], 0], BRAND.orange, 46);
    Q.forEach(([s, t0], i) => { const c = D.cards[i]; c.paint('q' + i, (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', title: s, accent: 'rgba(255,255,255,0.16)' }));
      c.set(P(t, t0 - 0.15, t0 + 0.35) * (1 - P(t, L3 - 0.3, L3 + 0.1)), [4 + i * 9, 10 + i * 1.4, 14 + (i % 2) * 1.8], { w: 8.0, h: 8.0 }); });
    const lit = P(t, tShow - 0.3, tShow + 0.3); [1, 2].forEach((i) => D.pins[i].set(P(t, tShow - 0.6, tShow) * (1 - P(t, STEPS[0][1], STEPS[0][1] + 0.6)), i === 1 ? D.PINAT.A : D.PINAT.B, t > tShow ? (t - tShow) * 0.8 : 0, lit));
    D.pins[0].set(P(t, L4 - 0.1, L4 + 0.6), D.PINAT.shop, t > L4 + 0.6 ? (t - L4) * 0.8 : 0);
    STEPS.forEach(([s, t0], i) => { const c = D.cards[3 + i]; c.paint('st' + i, (x, W2, H2) => face(x, W2, H2, { kicker: 'step ' + (i + 1), title: s.replace(' ', '\n') }));
      c.set(P(t, t0 - 0.2, t0 + 0.3) * (1 - P(t, TITLE - 0.2, TITLE + 0.3)), [-1.5 + i * 8.2, 8 + i * 1.0, 14 + (i % 2) * 1.8], { w: 7.4, h: 7.4 }); });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    hl(env, 'FIRST, THEY SEARCH', 'on the phone, before the visit', P(t, tSearch - 0.3, tSearch + 0.1) * (1 - P(t, L2 + 1.4, L2 + 1.8)), BRAND.orange);
    hl(env, 'NOT FOUND ONLINE?', 'the buyer may go elsewhere', P(t, tShow - 0.2, tShow + 0.2) * (1 - P(t, L4 - 0.3, L4)), '#FF8A7A');
    if (t > tShow + 0.4 && t < L4) { [D.PINAT.A, D.PINAT.B].forEach((q, i) => { const p = env.scr(q[0], q[1], q[2] + 3.6); env.ring(p, t, tShow + 0.1 + i * 0.25, '#8FB3DA', 12, 90); O.tag('another shop', p[0], p[1] - 70, 20, '#0E2440', '#F4E6D4', P(t, tShow + 0.2, tShow + 0.5) * (1 - P(t, L4 - 0.3, L4))); }); }
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 190, 1); env.slam('Selling online as a dealer', 960, 765, 70, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 240 * e, 812, 480 * e, 6); ctx.restore();
      O.text('DEALER DESK \u00B7 FIND \u00B7 CATALOGUE \u00B7 REPLY \u00B7 DELIVER', 960, 842, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['search', 'phone', 'deliver', 'someone', 'catalogue', 'profile', 'delivery'] };
}
