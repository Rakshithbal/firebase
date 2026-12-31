// Y37 chapter 4 — Listing well (S4_1–S4_5). A big listing card lifts out of the phone (shield on it); S4_2 a red "copied photo" card flips
// over to reveal a different product and fades, the real-stock card gets a teal "real stock photo" tag; S4_3 type · size · unit chips land
// (the unit chip reads per bag → per piece → per kilo on the words); S4_4 an "included / not included" strip settles under the price line
// ("₹ —"); S4_5 the truck delivers and a matching "✓ as listed" card rises over the house.
import { W } from './_ui.js'; import { listing, listCard, incl } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, S = D.S, C = D.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { gets: w('S4_1', 'gets'), list: w('S4_1', 'listings'), trust: w('S4_1', 'trust'), s2: tl.start('S4_2'), actual: w('S4_2', 'actual'), net: w('S4_2', 'internet'), s3: tl.start('S4_3'), type: w('S4_3', 'type'), size: w('S4_3', 'size'), unit: w('S4_3', 'unit'),
    bag: w('S4_3', 'bag'), piece: w('S4_3', 'piece'), kilo: w('S4_3', 'kilo'), s4: tl.start('S4_4'), inc: w('S4_4', 'included'), isnt: w('S4_4', "isn't"), s5: tl.start('S4_5'), orders: w('S4_5', 'orders'), get: w('S4_5', 'get') };
  const LC = [7.5, 11, 14.5], ROT = 0.32;
  const keys = [HOLD(from + 1.0, Object.assign({}, D.cams.phone, { s: 40, fz: 8 })), HOLD(B.list - 0.1, Object.assign({}, D.cams.phone, { s: 40, fz: 8, yaw: -0.24 })), HOLD(B.list + 1.1, Object.assign({}, C.front, { s: 30, fx: 14, fy: 10, fz: 12, tx: 1180, ty: 560 })),
    HOLD(B.s3 - 0.3, Object.assign({}, C.front, { s: 30, fx: 14, fy: 10, fz: 12, tx: 1180, ty: 560, yaw: -0.34 })), HOLD(B.s3 + 0.9, Object.assign({}, C.front, { s: 40, fx: 10, fy: 10, fz: 11, tx: 1180, ty: 540 })),
    HOLD(B.s5 - 0.3, Object.assign({}, C.front, { s: 40, fx: 10, fy: 10, fz: 11, tx: 1180, ty: 540, yaw: -0.36 })), HOLD(B.s5 + 1.0, Object.assign({}, C.house, { s: 22, fx: 20, fy: 22, fz: 6, tx: 1100, ty: 560, yaw: -0.5 })), HOLD(to + 0.6, Object.assign({}, C.house, { s: 22, fx: 20, fy: 22, fz: 6, tx: 1100, ty: 560, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.phone.paint('l1', (x, W2, H2) => listing(x, W2, H2, { badge: 1 }));
    const k = (t > B.type - 0.1 ? 1 : 0) + (t > B.size - 0.1 ? 1 : 0) + (t > B.unit - 0.1 ? 1 : 0), kk = t < B.s3 - 0.3 ? 3 : k, unit = t > B.kilo - 0.1 ? 'per kilo' : t > B.piece - 0.1 ? 'per piece' : 'per bag';
    const prod = t > B.kilo - 0.1 ? 'steel' : t > B.piece - 0.1 ? 'bricks' : 'cement', real = t > B.actual - 0.1 && t < B.s3 + 0.2;
    const lc = D.cards[0]; lc.paint('lc' + kk + unit + real, (x, W2, H2) => listCard(x, W2, H2, { prod, title: prod, unit, k: kk, badge: 1, tag: real ? 'real stock photo' : '', tagCol: '#1FA39A' }));
    const u = U.easeInOut(P(t, B.list - 0.3, B.list + 0.8)), a = D.phone.at(0.5, 0.45, 0.4), shrink = 1 - 0.0 * P(t, B.s5, B.s5 + 0.6);
    const pos = [U.lerp(a[0], LC[0], u), U.lerp(a[1], LC[1], u), U.lerp(a[2], LC[2], u) + Math.sin(Math.PI * u) * 1.5], sc = U.lerp(0.5, 1, u) * shrink;
    lc.set(P(t, B.list - 0.4, B.list), pos, { w: 9.6, h: 9.6, scale: sc });
    D.badge.set(P(t, B.list + 0.4, B.list + 0.8), D.onCard(pos, ROT, 3.2 * sc, 3.25 * sc, 0.5), { scale: 0.7 * sc });
    const fl = P(t, B.net + 0.2, B.net + 0.9), back = fl > 0.5, cp = D.cards[1];
    cp.paint('cp' + back, (x, W2, H2) => listCard(x, W2, H2, back ? { prod: 'tiles', title: 'what arrives', k: 0, noSlot: 1, tag: 'not the same', tagCol: '#D93A2B' } : { prod: 'cement', title: 'cement', k: 3, noSlot: 1, tag: 'copied photo', tagCol: '#D93A2B' }));
    cp.set(P(t, B.net - 0.5, B.net - 0.1) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.3)), [23, 8, 14.5], { w: 8.6, h: 8.6, rotY: ROT + Math.PI * 2 * U.easeInOut(fl), color: '#7A2418' });
    const st = D.strips[0], ik = (t > B.inc - 0.1 ? 1 : 0) + (t > B.isnt - 0.1 ? 1 : 0); st.paint('inc' + ik, (x, W2, H2) => incl(x, W2, H2, ik));
    st.set(P(t, B.s4 - 0.2, B.s4 + 0.3) * (1 - P(t, B.s5 + 0.6, B.s5 + 1.0)), [5.0, 6.0, 7.6], { scale: 3.0 });
    S.truck.set(P(t, B.orders - 0.3, B.get - 0.2)); S.paths.main.set(P(t, B.orders - 0.5, B.orders + 0.6), 0.9);
    const dl = D.cards[2]; dl.paint('dl', (x, W2, H2) => listCard(x, W2, H2, { prod: 'steel', title: 'steel', unit: 'per kilo', k: 3, noSlot: 1, tag: '\u2713 as listed', tagCol: '#1FA39A', edge: '#1FA39A' }));
    const roof = S.house.roof; dl.set(P(t, B.get - 0.3, B.get + 0.2), [roof[0] - 2, roof[1] - 3, roof[2] + 5.5], { w: 8.0, h: 8.0, color: '#14524C' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Listing well', from + 0.4);
    hl(env, 'VERIFICATION GETS YOU IN', 'your listings keep the trust', P(t, B.gets - 0.3, B.gets + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)) * f, BRAND.orange);
    hl(env, 'PHOTOS OF YOUR ACTUAL STOCK', 'not pictures from the internet', P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)) * f);
    hl(env, 'WRITE IT CLEARLY', 'type \u00B7 size \u00B7 unit', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'SAY IT PLAINLY', 'what\u2019s included, what isn\u2019t', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f);
    hl(env, 'WHAT YOUR LISTING SHOWS', 'is exactly what they get', P(t, B.s5 - 0.1, B.s5 + 0.3) * f, '#9FE3D6');
  }
  return { from, to, keys, update, draw, words: ['listings', 'trust', 'actual', 'internet', 'type', 'size', 'unit', 'included', 'exactly'] };
};
