// Y69 chapter 2 — Reading the chain (S2_1–S2_6). S2_1 the camera goes to the oldest card at the far end ("oldest first"); S2_2 its FROM / TO chips
// light ("giving · receiving"); S2_3 the TO name slides across to the next card's FROM chip and the link between them clicks teal; S2_4 the glide runs
// down the chain, each link clicking teal, to the seller; S2_5 the plinth badges pop as named (sale key, gift ribbon, partition split square,
// inheritance sprig); S2_6 a 3D "how far back? · ask your advocate" card over the far end.
// [VERIFY: how a title chain is read; transfers by gift, partition and inheritance and their papers; how far back to check — advocate]
import { W, chip, note, pill, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD, ctx } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { order: w('S2_1', 'order'), oldest: w('S2_1', 'oldest'), s2: tl.start('S2_2'), giving: w('S2_2', 'giving'), receiving: w('S2_2', 'receiving'),
    s3: tl.start('S2_3'), next: w('S2_3', 'next'), s4: tl.start('S2_4'), seller: w('S2_4', 'seller'), s5: tl.start('S2_5'), notsale: w('S2_5', 'sale'), gift: w('S2_5', 'gift'),
    partition: w('S2_5', 'partition'), inheritance: w('S2_5', 'inheritance'), s6: tl.start('S2_6'), paper: w('S2_6', 'paper'), advocate: w('S2_6', 'advocate'), far: w('S2_6', 'far'), go: w('S2_6', 'go') };
  const K = G.cams, N = G.N;
  const tLink = (j) => (j === 0 ? B.next + 0.2 : B.s4 + 0.3 + (j - 1) * ((B.seller - B.s4 - 0.1) / (N - 2)));   // link j (deed j → j+1) clicks teal
  const BADGE = { sale: B.notsale, gift: B.gift, partition: B.partition, inherit: B.inheritance };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.far, { s: 34, yaw: -0.55 })), HOLD(B.s2 - 0.1, Object.assign({}, K.far, { s: 92, fx: 26.1, fy: 36.1, fz: 3.6, yaw: -0.42, tx: 1200 })),
    HOLD(B.s3 + 0.2, Object.assign({}, K.far, { s: 70, fx: 24.4, fy: 34.3, fz: 3.6, yaw: -0.45 })), HOLD(B.s4 + 0.2, Object.assign({}, K.far, { s: 46, fx: 20.9, fy: 30.6, fz: 3.4 })),
    HOLD(B.seller, Object.assign({}, K.seller, { s: 44, fx: 10.4, fy: 19.5 })), HOLD(B.s5 + 0.3, Object.assign({}, K.chain, { s: 25, yaw: -0.4, fz: 2 })),
    HOLD(B.s6 + 0.3, Object.assign({}, K.far, { s: 30, fx: 22, fy: 32, fz: 4.5, yaw: -0.5 })), HOLD(to + 0.4, Object.assign({}, K.far, { s: 31, fx: 22, fy: 32, fz: 4.5, yaw: -0.6 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.deeds.forEach((d, i) => { const inT = i === 0 ? tLink(0) - 1.0 : tLink(i - 1), outT = i < N - 1 ? tLink(i) : 1e9;
      const fh = i === 0 ? (t >= B.giving ? 1 : 0) : (t >= inT ? 1 : 0), th = i === 0 ? (t >= B.receiving ? 1 : 0) : (t >= outT - 0.6 ? 1 : 0);
      d.set(1, { fromHL: t < to - 0.8 ? fh : 0, toHL: t < to - 0.8 ? th : 0 }, { glow: 0.7 * U.bump(t, i ? inT + 0.2 : B.oldest + 0.2, 0.5), glowCol: TEAL });
      d.plinthSet(1, P(t, BADGE[d.kind] - 0.2, BADGE[d.kind] + 0.2)); });
    G.segs.forEach((s, j) => { const k = P(t, tLink(j), tLink(j) + 0.3); s.set(1, k > 0 ? 1 : 0, k); });
    const c = G.wide[0]; c.paint('far', (x, cw, ch) => G.paint.msg(x, cw, ch, 'how far back?', 'ask your advocate', TEAL));
    c.set(P(t, B.advocate - 0.4, B.advocate + 0.2) * (1 - P(t, to - 0.5, to)), [24.5, 31.0, 7.6], { w: 4.6, tilt: -0.1 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Reading the chain', from + 0.4);
    note(env, P(t, B.order - 0.4, B.order) * (1 - P(t, B.s2 - 0.3, B.s2)), 'LAY THE DEEDS OUT', [['oldest first', BRAND.orange, P(t, B.oldest - 0.4, B.oldest)]]);
    chip(env, 'oldest', G.deeds[0].top(), P(t, B.oldest, B.oldest + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), '#5A6B80', 10, 24);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'EACH DEED', [['someone giving', INK, P(t, B.giving - 0.4, B.giving)], ['someone receiving', '#7FE0D6', P(t, B.receiving - 0.4, B.receiving)]], { kc: TEAL });
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THE LINK', [['receiver in one deed', INK], ['= giver in the next', '#7FE0D6', P(t, B.next - 0.5, B.next)]], { kc: TEAL });
    // the TO name of deed 0 slides across into deed 1's FROM chip
    const u = U.easeInOut ? U.easeInOut(P(t, B.next - 0.6, B.next + 0.2)) : P(t, B.next - 0.6, B.next + 0.2); const pa = P(t, B.next - 0.8, B.next - 0.6) * (1 - P(t, B.next + 0.2, B.next + 0.5));
    if (pa > 0) { const a = env.scr(...G.deeds[0].at(0.5, 390 / 720)), b = env.scr(...G.deeds[1].at(0.5, 250 / 720)); pill(env, 'Owner B', U.lerp(a[0], b[0], u), U.lerp(a[1], b[1], u) - 40 * Math.sin(Math.PI * u), pa, TEAL, 30); }
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'LINK BY LINK', [['all the way to your seller', '#7FE0D6', P(t, B.seller - 0.6, B.seller)]], { kc: TEAL, w: 640 });
    chip(env, 'seller', G.deeds[N - 1].top(), P(t, B.seller, B.seller + 0.3) * (1 - P(t, B.s5, B.s5 + 0.3)), TEAL, 10, 24);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)), 'NOT EVERY LINK IS A SALE', [['gift \u00B7 partition', INK, P(t, B.gift - 0.4, B.gift)], ['inheritance', INK, P(t, B.inheritance - 0.4, B.inheritance)]], { w: 640 });
    [['sale', 0], ['inheritance', 1], ['partition', 2], ['gift', 3]].forEach(([s, i]) => { const d = G.deeds[i]; const tt = BADGE[d.kind]; chip(env, s, d.plinth(), P(t, tt, tt + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), '#20324A', -70, 20); });
    note(env, P(t, B.s6 - 0.1, B.s6 + 0.2) * f, 'EACH NEEDS ITS OWN PAPER', [['how far back?', INK, P(t, B.far - 0.4, B.far)], ['your advocate will say', '#7FE0D6', P(t, B.advocate - 0.4, B.advocate)]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['order', 'oldest', 'giving', 'receiving', 'next', 'link', 'seller', 'sale', 'gift', 'partition', 'inheritance', 'advocate'] };
};
