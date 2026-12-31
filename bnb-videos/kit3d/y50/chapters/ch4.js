// Y50 chapter 4 — Paying online (S4_1–S4_5). A generic "official website" payment screen rises and glows (no portal name, no logo); S4_2 a calendar card
// rings one slot ("book a time slot"). S4_3 the three fields tick teal: property details · value · names. S4_4 a generic payment card taps the receipt
// printer, the button reads PAID and a blank SAMPLE receipt prints out; a red dotted side path to a "personal account" card is blocked by a red barrier.
// S4_5 the receipt flies into the teal folder: "save every receipt".
// [VERIFY: online payment through the official system; slot booking; correct payment route; what to check before paying — sub-registrar office / advocate]
import { W, chip, note, TEAL, RED } from './_ui.js';
import { personal, receipt } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { online: w('S4_1', 'online'), official: w('S4_1', 'official'), portal: w('S4_1', 'portal'), office: w('S4_1', 'office'), s2: tl.start('S4_2'), slot: w('S4_2', 'slot'),
    s3: tl.start('S4_3'), prop: w('S4_3', 'property'), value: w('S4_3', 'value'), names: w('S4_3', 'names'), s4: tl.start('S4_4'), pay: w('S4_4', 'pay'), route: w('S4_4', 'route'),
    never: w('S4_4', 'never'), account: w('S4_4', 'account'), s5: tl.start('S4_5'), receipt: w('S4_5', 'receipt'), day: w('S4_5', 'day'), later: w('S4_5', 'later') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, { s: 40, yaw: -0.25, pitch: 1.1, tx: 1180, ty: 560, fx: 10, fy: 15.5, fz: 5 }), HOLD(B.online + 0.3, K.pay),
    HOLD(B.s2 + 0.3, { s: 44, yaw: -0.3, pitch: 1.12, tx: 1180, ty: 560, fx: 10.5, fy: 16, fz: 5.6 }), HOLD(B.s3 + 0.3, Object.assign({}, K.pay, { s: 68, yaw: 0.0, fz: 4.4 })),
    HOLD(B.names + 0.6, Object.assign({}, K.pay, { s: 66, yaw: -0.12, fz: 4.4 })), HOLD(B.s4 + 0.4, { s: 60, yaw: -0.2, pitch: 1.1, tx: 1240, ty: 580, fx: 17, fy: 12.8, fz: 3.2 }),
    HOLD(B.never + 0.3, { s: 54, yaw: -0.3, pitch: 1.08, tx: 1240, ty: 600, fx: 19.6, fy: 14.2, fz: 3.6 }), HOLD(B.s5 + 0.3, { s: 48, yaw: -0.4, pitch: 1.08, tx: 1200, ty: 600, fx: 19.5, fy: 10.5, fz: 3 }),
    HOLD(to + 0.5, { s: 50, yaw: -0.5, pitch: 1.08, tx: 1200, ty: 600, fx: 20, fy: 10.5, fz: 3 })];
  const inWin = (t) => t >= from && t < to;
  const CARD0 = [18.2, 10.6, 3.4], PERS = [22.6, 16.5, 4.4];
  function update(t) {
    if (!inWin(t)) return;
    const tw = 1 - P(t, from + 0.1, from + 0.9); C.tower.stack([tw, tw, tw, tw, tw, tw]);   // the tower steps aside (it would crowd the top band); it returns in the close
    C.pay.set(P(t, B.online - 0.6, B.online + 0.2) * (1 - P(t, B.never - 0.4, B.never + 0.3))); C.pay.glow(P(t, B.official - 0.2, B.official + 0.2) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.3)));
    const tk = [P(t, B.prop - 0.1, B.prop + 0.4), P(t, B.value - 0.1, B.value + 0.4), P(t, B.names - 0.1, B.names + 0.4)].map((k) => Math.round(k * 8) / 8);
    const tap = U.bump(t, B.route - 0.3, 0.45), press = t >= B.route - 0.2 ? 1 : 0; C.pay.redraw('p' + tk.join(',') + press, tk, press);
    const cal = G.cards[0]; const ring = t >= B.slot - 0.1 ? 15 : -1; cal.paint('calr' + ring, (x, cw, ch) => G.paintCalendar(x, cw, ch, 0, ring));
    cal.set(P(t, B.s2 - 0.3, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.3)), [13.4, 17, 5.6], { w: 3.4, h: 3.4, rotY: 0.1, color: '#20324A' });
    // payment card → printer tap; the receipt prints; later it flies into the folder
    const pr = C.printer; const flyR = U.easeInOut(P(t, B.receipt - 0.1, B.receipt + 1.0));
    pr.set(P(t, B.s4 - 0.6, B.s4 + 0.1), t < B.receipt - 0.1 ? P(t, B.route, B.route + 1.0) : 0);
    const tp = [pr.pos[0] + 0.6, pr.pos[1] - 0.2, 2.4];
    C.payCard.set(P(t, B.pay - 0.6, B.pay) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.2)), [U.lerp(CARD0[0], tp[0], tap), U.lerp(CARD0[1], tp[1], tap), U.lerp(CARD0[2], tp[2], tap)], { rotY: -0.2, tilt: U.lerp(-0.35, -1.2, tap) });
    const pc = G.cards[1]; const blk = P(t, B.account - 0.1, B.account + 0.4); pc.paint('pers' + Math.round(blk * 6), personal(blk));
    pc.set(P(t, B.never - 0.5, B.never + 0.1) * (1 - P(t, B.s5 + 0.3, B.s5 + 0.8)), PERS, { w: 3.6, h: 3.6, rotY: -0.35, color: blk > 0.5 ? '#7A2A22' : '#5A4A40' });
    C.blockPath.path([CARD0[0] + 0.4, CARD0[1] + 0.5, CARD0[2] + 0.4], [PERS[0] - 1.2, PERS[1] - 0.3, PERS[2]]);
    C.blockPath.set(P(t, B.never, B.account - 0.1) * (1 - P(t, B.s5 + 0.3, B.s5 + 0.8)), blk * (1 - P(t, B.s5 + 0.3, B.s5 + 0.8)));
    G.folder.set(P(t, B.s5 - 0.4, B.s5 + 0.3));
    const rc = G.cards[2]; rc.paint('rc' + (t > B.receipt + 1.0 ? 1 : 0), receipt(t > B.receipt + 1.0 ? 1 : 0)); const a = pr.top(), sl = G.folder.slot();
    rc.set(t >= B.receipt - 0.1 ? 1 - P(t, B.later + 0.2, B.later + 0.5) : 0, [U.lerp(a[0], sl[0], flyR), U.lerp(a[1] - 0.2, sl[1], flyR), U.lerp(a[2] - 1.3, sl[2] + 0.4, flyR) + 2.4 * Math.sin(Math.PI * flyR)],
      { w: 2.0, h: 2.6, rotY: U.lerp(0.12, -0.35, flyR), tilt: -0.15, scale: 1 - 0.2 * flyR, color: '#E5DCCD' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Paying online', from + 0.4);
    note(env, P(t, B.online - 0.5, B.online) * (1 - P(t, B.s2 - 0.3, B.s2)), 'IN KARNATAKA, USUALLY', [['paid online', BRAND.orange], ['through the official state portal', INK, P(t, B.official - 0.4, B.official)]],
      { w: 640, sub: '[confirm the official route]' });
    chip(env, 'official website \u00B7 generic', C.pay.top(), P(t, B.portal - 0.2, B.portal + 0.2) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.1)), '#2F5F92', 0, 24);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'YOU MAY ALSO', [['book a time slot', BRAND.orange, P(t, B.slot - 0.4, B.slot)], ['for registration', INK]]);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'BEFORE PAYING, CHECK', [['property details', '#7FE0D6', P(t, B.prop - 0.3, B.prop)], ['the value', '#7FE0D6', P(t, B.value - 0.3, B.value)], ['the names', '#7FE0D6', P(t, B.names - 0.3, B.names)]], { kc: TEAL });
    note(env, P(t, B.pay - 0.3, B.pay + 0.1) * (1 - P(t, B.never - 0.3, B.never)), 'PAY ONLY', [['through the official route', '#7FE0D6']], { kc: TEAL });
    chip(env, 'receipt \u00B7 sample', [C.printer.pos[0], C.printer.pos[1], 5.4], P(t, B.route + 0.8, B.route + 1.1) * (1 - P(t, B.never - 0.2, B.never + 0.1)), TEAL, 0, 24);
    note(env, P(t, B.never - 0.3, B.never + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'NEVER', [['into someone\u2019s', '#FFD2CA'], ['personal account', '#FFD2CA']], { kc: '#FF8A7A' });
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'SAVE EVERY RECEIPT', [['you\u2019ll need them', '#7FE0D6'], ['on registration day, and later', INK, P(t, B.day - 0.5, B.day)]], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['online', 'official', 'portal', 'slot', 'property', 'value', 'names', 'never', 'personal', 'receipt'] };
};
