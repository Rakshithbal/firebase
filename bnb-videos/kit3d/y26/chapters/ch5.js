// Y26 chapter 5 — Clear delivery (S5_1–S5_6). A teal delivery-area ring spreads around the yard; a "charge? say it clearly" card; a calendar
// card with a time window ("in writing"); the truck leaves the yard (phone: "truck on the way" + a floating orange bubble), drives the route to
// the house; at unloading a "delivery note · SAMPLE" card ticks quantity · condition · signed; the shop pin pulses.
import { W } from './_ui.js'; import { chat, onTheWay, face } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, S = D.S, C = D.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { won: w('S5_1', 'won'), s2: tl.start('S5_2'), where: w('S5_2', 'deliver'), charge: w('S5_2', 'charge'), s3: tl.start('S5_3'), conf: w('S5_3', 'confirm'), win: w('S5_3', 'window'),
    s4: tl.start('S5_4'), msg: w('S5_4', 'message'), leaves: w('S5_4', 'leaves'), s5: tl.start('S5_5'), qty: w('S5_5', 'quantity'), sign: w('S5_5', 'signed'), s6: tl.start('S5_6'), reg: w('S5_6', 'regular') };
  const keys = [HOLD(from + 1.0, Object.assign({}, C.wide, { s: 16.5, fz: 5, fx: 17, tx: 1060 })), HOLD(B.s3 - 0.4, Object.assign({}, C.wide, { s: 17, fz: 5, fx: 17, tx: 1060, yaw: -0.42 })), HOLD(B.s3 + 0.9, Object.assign({}, C.front, { s: 26, fx: 18, fy: 10, fz: 11, tx: 1150 })),
    HOLD(B.s5 - 0.3, Object.assign({}, C.front, { s: 22, fx: 17, fy: 17, fz: 7, yaw: -0.62, pitch: 1.0 })), HOLD(B.s5 + 0.9, Object.assign({}, C.house, { s: 32, fz: 3, fx: 19, fy: 22, tx: 1150, ty: 600, yaw: -0.55, pitch: 0.7 })), HOLD(to + 0.6, Object.assign({}, C.house, { s: 32, fz: 3, fx: 19, fy: 22, tx: 1150, ty: 600, yaw: -0.42, pitch: 0.7 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.pins[0].set(1, D.PINAT.shop, t > B.s6 ? (t - B.s6) * 0.8 : 0); D.area.set(P(t, B.where - 0.3, B.where + 0.5) * (1 - 0.6 * P(t, B.s4, B.s4 + 0.6)), 19);
    D.phone.paint(t > B.msg ? 'otw' : 'c4', (x, W2, H2) => (t > B.msg ? onTheWay(x, W2, H2) : chat(x, W2, H2, 4)));
    const ch = D.cards[0]; ch.paint('chg', (x, W2, H2) => face(x, W2, H2, { kicker: 'delivery charge?', title: 'say it\nclearly', sub: 'before the order', accent: BRAND.orange }));
    ch.set(P(t, B.charge - 0.3, B.charge + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.1)), [23, 9, 13.5], { w: 9.4, h: 9.4 });
    const cal = D.cards[1]; cal.paint('cal', (x, W2, H2) => face(x, W2, H2, { kind: 'cal', sub: 'time window \u00B7 in writing', accent: '#1FA39A' }));
    cal.set(P(t, B.conf - 0.2, B.conf + 0.3) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2)), [22, 9, 14], { w: 9.4, h: 9.4 });
    S.truck.set(P(t, B.leaves - 0.4, B.s5 + 0.4)); S.paths.main.set(P(t, B.leaves - 0.4, B.s5 + 0.2), 0.9);
    const bb = D.cards[2]; bb.paint('otw', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', title: 'truck on\nthe way', accent: BRAND.orange }));
    bb.set(P(t, B.msg - 0.1, B.msg + 0.4) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), [19, 8, 14.5], { w: 6.4, h: 6.4 });
    const k = (t > B.qty ? 1 : 0) + (t > B.qty + 0.6 ? 1 : 0) + (t > B.sign ? 1 : 0); const nt = D.cards[3]; nt.paint('nt' + k, (x, W2, H2) => face(x, W2, H2, { kind: 'note', k }));
    nt.set(P(t, B.s5 - 0.1, B.s5 + 0.4), [11, 21, 12.5], { w: 9.0, h: 9.0 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Clear delivery', from + 0.4);
    hl(env, 'WHERE ORDERS ARE', 'won or lost', P(t, B.won - 0.6, B.won - 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)) * f, BRAND.orange);
    hl(env, 'SAY WHERE YOU DELIVER', 'and whether there\u2019s a charge', P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)) * f);
    hl(env, 'DATE + TIME WINDOW', 'confirmed in writing', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'TRUCK LEAVES?', 'send a message', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f);
    hl(env, 'AT UNLOADING', 'check the quantity, get it signed', P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)) * f);
    hl(env, 'ONE CLEAR DELIVERY', 'a regular customer', P(t, B.s6 - 0.1, B.s6 + 0.3) * f, '#9FE3D6');
  }
  return { from, to, keys, update, draw, words: ['won', 'deliver', 'charge', 'writing', 'message', 'signed', 'regular'] };
};
