// Y50 chapter 1 — Stamp duty (S1_1–S1_5). The cost tower stands beside the house; the STAMP DUTY block lifts and glows orange; a SAMPLE sale-deed card
// floats up ("on the document"). S1_2 "usually the biggest part". S1_3 three document cards (sale · gift · lease) orbit the block, each nudging its height
// a little (no rates). S1_4 a calendar card flips: "rates change — check current". S1_5 an old "a friend's receipt" card washes out grey → teal "check the current rate".
// [VERIFY: stamp duty definition; rate on value; varies by document type; set and revised by the state — advocate / sub-registrar office]
import { W, chip, note, TEAL } from './_ui.js';
import { word, deed, friend } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { stamp: w('S1_1', 'stamp'), tax: w('S1_1', 'tax'), doc: w('S1_1', 'document'), s2: tl.start('S1_2'), biggest: w('S1_2', 'biggest'), s3: tl.start('S1_3'), rate: w('S1_3', 'rate'),
    type: w('S1_3', 'type'), sale: w('S1_3', 'sale'), gift: w('S1_3', 'gift'), lease: w('S1_3', 'lease'), s4: tl.start('S1_4'), change: w('S1_4', 'change'),
    s5: tl.start('S1_5'), friend: w('S1_5', 'friend'), ago: w('S1_5', 'ago'), check: w('S1_5', 'check') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.tower, { s: 54, yaw: -0.25, fz: 5.6 })), HOLD(B.stamp + 0.6, Object.assign({}, K.towerTop, { s: 74, fz: 7.6, yaw: -0.35 })),
    HOLD(B.doc + 0.2, Object.assign({}, K.towerTop, { s: 62, fx: 11.5, fy: 24, fz: 6.6, yaw: -0.2 })), HOLD(B.s2 + 0.5, Object.assign({}, K.towerTop, { s: 70, fz: 7.4, yaw: -0.45 })),
    HOLD(B.type - 0.6, Object.assign({}, K.tower, { s: 50, fx: 13, fy: 24, fz: 6.6, yaw: -0.2, ty: 590 })), HOLD(B.s4 - 0.4, Object.assign({}, K.tower, { s: 50, fx: 13, fy: 24, fz: 6.6, yaw: -0.05, ty: 590 })),
    HOLD(B.s4 + 0.8, { s: 66, yaw: -0.25, pitch: 1.12, tx: 1220, ty: 560, fx: 13.6, fy: 22, fz: 5 }), HOLD(B.s5 + 0.6, { s: 56, yaw: -0.05, pitch: 1.12, tx: 1220, ty: 630, fx: 14.4, fy: 21.5, fz: 4.6 }),
    HOLD(to + 0.5, { s: 55, yaw: 0.05, pitch: 1.12, tx: 1220, ty: 630, fx: 14.4, fy: 21.5, fz: 4.6 })];
  const inWin = (t) => t >= from && t < to;
  // the duty block's height nudge per document type (visual only, no rates)
  const nudge = (t) => 1 + 0.14 * U.bump(t, B.sale + 0.2, 0.35) - 0.12 * U.bump(t, B.gift + 0.2, 0.35) + 0.06 * U.bump(t, B.lease + 0.25, 0.4);
  const lift = (t) => 1.4 * U.easeInOut(P(t, B.stamp - 0.2, B.stamp + 0.6)) * (1 - U.easeInOut(P(t, B.s4 - 0.3, B.s4 + 0.5)));
  function update(t) {
    if (!inWin(t)) return;
    const L = lift(t), sy = nudge(t), dh = (sy - 1) * C.duty.h, gl = P(t, B.stamp, B.stamp + 0.4) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3));
    C.tower.stack([1, 1, 1, 1, 1, 1], { lift: [0, L, L + dh, L + dh, L + dh, L + dh], sy: [1, sy, 1, 1, 1, 1], glow: [0, gl, 0, 0, 0, 0] });
    const dc = G.cards[3]; dc.paint('deed', deed); dc.set(P(t, B.doc - 0.5, B.doc + 0.2) * (1 - P(t, B.s2 + 0.4, B.s2 + 0.8)), [14.2, 23, 4.8], { w: 3.2, h: 3.2, rotY: -0.12, color: '#E5DCCD' });
    // three document cards orbit the stamp-duty block
    const zc = C.tower.restZ(1) + L + 0.9;
    [['sale', B.sale, '#2F5F92'], ['gift', B.gift, '#5A3F8C'], ['lease', B.lease, '#2F7F6E']].forEach(([s, t0, c], i) => { const cd = G.cards[i]; cd.paint('w' + s, word(s, c));
      const sw = 0.35 * Math.sin(0.9 * (t - B.type) + i * 2.1);   // a slow fan in front of the block (no card passes behind the tower)
      cd.set(P(t, t0 - 0.45, t0 + 0.1) * (1 - P(t, B.s4 + 0.1, B.s4 + 0.6)), [C.tower.pos[0] + 4.4 + i * 3.4 + 0.5 * sw, C.tower.pos[1] - 4.2 + 0.9 * i, zc - 1.2 + 0.4 * Math.sin(2 * sw + i)], { w: 3.0, h: 3.0, rotY: 0.2 + 0.5 * sw, tilt: -0.15, color: c }); });
    const cal = G.cards[4]; const fl = P(t, B.change - 0.1, B.change + 0.7); cal.paint('cal' + Math.round(fl * 12), (x, cw, ch) => G.paintCalendar(x, cw, ch, fl, fl >= 1 ? 16 : -1));
    cal.set(P(t, B.s4 - 0.3, B.s4 + 0.3) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.6)), [14.2, 22.5, 4.8], { w: 3.4, h: 3.4, rotY: -0.1, color: '#20324A' });
    const fr = G.cards[5]; const gk = P(t, B.ago - 0.1, B.ago + 0.6); fr.paint('fr' + Math.round(gk * 10), friend(gk));
    fr.set(P(t, B.friend - 0.6, B.friend), [14.8, 21.8, 4.4], { w: 3.4, h: 3.4, rotY: -0.05, tilt: -0.1 - 0.25 * gk, color: '#B8AE9F', scale: 1 - 0.12 * gk });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Stamp duty', from + 0.4);
    note(env, P(t, B.tax - 0.4, B.tax) * (1 - P(t, B.s2 - 0.3, B.s2)), 'STAMP DUTY', [['a tax the state charges', INK], ['on the document', BRAND.orange, P(t, B.doc - 0.4, B.doc)]], { sub: '[confirm with an advocate]' });
    note(env, P(t, B.biggest - 0.5, B.biggest) * (1 - P(t, B.s3 - 0.3, B.s3)), 'USUALLY', [['the biggest part', BRAND.orange], ['of the registration cost', INK]]);
    chip(env, 'stamp duty', C.duty.side(1), P(t, B.stamp + 0.2, B.stamp + 0.5) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 0, 28, 110);
    note(env, P(t, B.rate - 0.5, B.rate) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WORKED OUT AS', [['a rate on the property\u2019s value', BRAND.orange], ['the rate can depend on the document', INK, P(t, B.type - 0.4, B.type)]],
      { w: 660, sub: '[no rates shown \u00B7 verify current rates]' });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THE STATE', [['sets the rates', INK], ['and can change them', BRAND.orange, P(t, B.change - 0.4, B.change)]]);
    chip(env, 'rates change \u2014 check current', [14.2, 22.5, 7.2], P(t, B.change + 0.3, B.change + 0.6) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.1)), BRAND.orange, 10, 26);
    note(env, P(t, B.friend - 0.6, B.friend - 0.2) * (1 - P(t, B.check - 0.4, B.check - 0.1)), 'DON\u2019T RELY ON', [['what a friend paid', '#FFD2CA'], ['a few years ago', INK]], { kc: '#FF8A7A' });
    note(env, P(t, B.check - 0.2, B.check + 0.2) * f, 'CHECK', [['the current rate', '#7FE0D6'], ['for your deal', INK]], { kc: TEAL, sub: '[advocate / sub-registrar office]' });
  }
  return { from, to, keys, update, draw, words: ['stamp', 'duty', 'tax', 'biggest', 'rate', 'sale', 'gift', 'lease', 'change', 'current'] };
};
