// Y37 part 0 — OPENING (0 – ~24.9 s). The materials yard rises on the tile; a generic phone rises showing a plain listing with an empty badge
// slot; L3 a dotted 3D arc runs from a house towards the phone and pauses; L4 the teal shield stamps onto the listing and the arc completes;
// L5 five step cards fan out (why · documents · checks · listing · trust); title "Becoming a verified seller".
import { W } from './_ui.js'; import { listing, face } from './_screen.js'; import { hl } from './_hl.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, D, O, ctx } = env; const w = W(env), P = U.prog, S = D.S, C = D.cams;
  const from = 0, to = tl.start('S1_1') - 0.4, L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4'), L5 = tl.start('L5');
  const tOnline = w('L1', 'online'), tTouch = w('L1', 'touch'), tLook = w('L3', 'look'), tSign = w('L3', 'sign'), tVer = w('L4', 'verification');
  const STEPS = [['why it\nmatters', w('L5', 'matters')], ['documents', w('L5', 'documents')], ['checks', w('L5', 'checks')], ['listing\nwell', w('L5', 'list')], ['keeping\ntrust', w('L5', 'trust')]];
  const TITLE = STEPS[4][1] + 0.6;
  const PH = { s: 58, yaw: -0.34, pitch: 0.84, tx: 1230, ty: 560, fx: 14.5, fy: 8, fz: 7 };
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 14.5 })), HOLD(tOnline - 0.6, Object.assign({}, C.wide, { s: 15.5, yaw: -0.46 })), HOLD(tOnline + 0.9, PH), HOLD(L3 - 0.4, Object.assign({}, PH, { yaw: -0.26 })),
    HOLD(L3 + 0.9, Object.assign({}, C.front, { s: 24, fx: 17, fy: 10, fz: 8, tx: 1160, ty: 600, yaw: -0.5 })), HOLD(tVer - 0.9, Object.assign({}, C.front, { s: 24, fx: 17, fy: 10, fz: 8, tx: 1160, ty: 600, yaw: -0.42 })),
    HOLD(tVer + 0.3, Object.assign({}, PH, { s: 66, fz: 8, tx: 1150 })), HOLD(L5 - 0.1, Object.assign({}, PH, { s: 66, fz: 8, tx: 1150, yaw: -0.28 })),
    HOLD(STEPS[0][1] + 0.5, Object.assign({}, C.front, { s: 27, fx: 15, fy: 10, fz: 15, tx: 1250, ty: 560 })), HOLD(TITLE - 0.2, Object.assign({}, C.front, { s: 27, fx: 15, fy: 10, fz: 15, tx: 1230, ty: 560, yaw: -0.36 })),
    HOLD(to + 0.4, Object.assign({}, C.wide, { fz: 8, ty: 470, pitch: 0.98, yaw: -0.44 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    S.shop.set(P(t, 0.2, 1.4)); S.yard.set(P(t, 0.5, 2.2)); S.house.set(4 * P(t, 0.4, 1.8)); S.houses.B.set(P(t, 0.7, 1.9)); S.houses.C.set(P(t, 0.9, 2.1));
    D.phone.set(P(t, tOnline - 0.9, tOnline)); const b = t > tVer + 0.2 ? 1 : 0; D.phone.paint('l' + b, (x, W2, H2) => listing(x, W2, H2, { badge: b }));
    const st = P(t, tVer - 0.25, tVer + 0.2); D.badge.set(st, D.phone.at(0.83, 0.12, 0.42), { scale: 0.62, rotY: 0.32, tilt: -0.14 });
    const roof = S.houses.B.roof, top = D.phone.at(0.5, 0.05, 0.3);
    D.arcs[0].set(0.62 * P(t, tLook - 0.3, tSign) + 0.38 * P(t, tVer + 0.2, tVer + 1.0), [roof[0], roof[1], roof[2] + 0.5], top, { h: 5, col: t > tVer + 0.2 ? '#1FA39A' : BRAND.orange });
    STEPS.forEach(([s, t0], i) => { const c = D.cards[i]; c.paint('st' + i, (x, W2, H2) => face(x, W2, H2, { kicker: 'step ' + (i + 1), title: s }));
      c.set(P(t, t0 - 0.2, t0 + 0.3) * (1 - P(t, TITLE - 0.2, TITLE + 0.3)), [-3.2 + i * 9.0, 8 + i * 1.0, 14 + (i % 2) * 1.8], { w: 7.4, h: 7.4 }); });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    hl(env, 'BUYING MATERIALS ONLINE', 'they can\u2019t touch it first', P(t, tTouch - 0.6, tTouch - 0.2) * (1 - P(t, L3 - 0.4, L3)), BRAND.orange);
    hl(env, 'BEFORE THEY ORDER', 'one sign: a real business', P(t, tLook - 0.2, tLook + 0.2) * (1 - P(t, L4 - 0.2, L4 + 0.1)));
    hl(env, 'THAT\u2019S WHAT', 'verification is for', P(t, tVer - 0.2, tVer + 0.2) * (1 - P(t, L5 + 0.6, L5 + 1.0)), '#9FE3D6');
    if (t > tVer + 0.1 && t < L5 + 1) { const q = D.phone.at(0.83, 0.12, 0.5); const p = env.scr(q[0], q[1], q[2]); env.ring(p, t, tVer + 0.15, '#1FA39A', 20, 170); }
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 190, 1); env.slam('Becoming a verified seller', 960, 765, 70, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 240 * e, 812, 480 * e, 6); ctx.restore();
      O.text('DEALER DESK \u00B7 PAPERS \u00B7 CHECKS \u00B7 LISTINGS \u00B7 TRUST', 960, 842, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['online', 'touch', 'stock', 'sign', 'verification', 'documents', 'checks', 'trust'] };
}
