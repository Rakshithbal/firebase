// Y48 chapter 1 — Wrong grade (S1_1–S1_8). A SAMPLE drawing unrolls on a slanted table; its "materials · [as per drawing]" box lights orange.
// A steel bundle and a cement stack sit either side with BLANK grade tags that glow red (bought by habit / by what the shop has); a shop counter card
// offers "just as good" in red; the myth card. Rewind: the tags turn teal "as per drawing", the camera checks the mark on the bar and the print on the
// bag, a phone card "calling your engineer" pulses, and a sample tray (sand · brick · block) gets three teal chips.
// [VERIFY: grades/types set by the engineer on the drawing; higher grade not automatically better; markings on bars and bags — engineer]
import { W, chip, note, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), s2: tl.start('S1_2'), types: w('S1_2', 'types'), chooses: w('S1_2', 'chooses'), drawing: w('S1_2', 'drawing'),
    s3: tl.start('S1_3'), habit: w('S1_3', 'habit'), shop: w('S1_3', 'shop'), stock: w('S1_3', 'stock'),
    s4: tl.start('S1_4'), higher: w('S1_4', 'higher'), isnt: w('S1_4', "isn't"), lower: w('S1_4', 'lower'), load: w('S1_4', 'load'),
    s5: tl.start('S1_5'), take: w('S1_5', 'take'), list: w('S1_5', 'list'), exactly: w('S1_5', 'exactly'), written: w('S1_5', "what's"),
    s6: tl.start('S1_6'), bar: w('S1_6', 'bar'), bag: w('S1_6', 'bag'), s7: tl.start('S1_7'), dealer: w('S1_7', 'dealer'), call: w('S1_7', 'call'), agree: w('S1_7', 'agree'),
    s8: tl.start('S1_8'), sand: w('S1_8', 'sand'), bricks: w('S1_8', 'bricks'), blocks: w('S1_8', 'blocks'), kind: w('S1_8', 'kind') };
  const SX = 5.5, SY = 11, CX = 24.5, CY = 11, DX = 15, DY = 14;   // steel bundle · cement stack · drawing
  const keys = [HOLD(from + 0.6, Object.assign({}, K.drawing, { s: 70, yaw: -0.45, fy: 12 })), HOLD(B.s2, Object.assign({}, K.drawing, { s: 80, fy: 13 })), HOLD(B.drawing + 0.3, Object.assign({}, K.drawing, { s: 102, yaw: -0.05 })),
    HOLD(B.s3 + 0.3, Object.assign({}, K.shop, { s: 64, fx: 15, fy: 10, yaw: 0.05 })), HOLD(B.stock + 0.4, Object.assign({}, K.shop, { s: 74, fx: 15, fy: 9, yaw: -0.15 })),
    HOLD(B.s4 + 0.4, Object.assign({}, K.stacks, { s: 58, fy: 12, fx: 15, yaw: -0.3 })), HOLD(B.s5 + 0.3, Object.assign({}, K.stacks, { s: 61, fy: 12, fx: 15, yaw: -0.1 })),
    HOLD(B.s6 + 0.2, Object.assign({}, K.steelc, { s: 78, fx: SX + 2.5, fy: SY - 1, fz: 1.6, tx: 1100, ty: 600, yaw: -0.3 })), HOLD(B.bag - 0.2, Object.assign({}, K.cementc, { s: 78, fx: CX - 2.0, fy: CY - 1, fz: 1.6, tx: 1100, ty: 600, yaw: 0.15 })),
    HOLD(B.s7 + 0.4, Object.assign({}, K.shop, { s: 83, fx: 15, fy: 6.5, fz: 2.4, yaw: -0.2 })), HOLD(B.s8 + 0.3, Object.assign({}, K.shop, { s: 96, fx: 15, fy: 6.5, fz: 1.8, yaw: 0.1 })), HOLD(to + 0.6, Object.assign({}, K.shop, { s: 99, fx: 15, fy: 6.5, fz: 1.8, yaw: 0.2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const ok = P(t, B.written - 0.1, B.written + 0.3);   // tags turn teal
    const bad = P(t, B.habit - 0.2, B.habit + 0.2) * (1 - ok);
    S.steel.set({ a: 1, x: SX, y: SY, roll: P(t, from + 0.2, from + 1.4), tone: bad * 0.5 });
    S.cement.set({ a: 1, x: CX, y: CY, drop: P(t, from + 0.5, from + 1.5), tone: bad * 0.5 });
    const tagA = P(t, B.s3 - 0.3, B.s3 + 0.2), st = ok > 0.5 ? 'ok' : bad > 0.5 ? 'bad' : 0, txt = ok > 0.5 ? 'as per drawing' : '';
    S.steelTag.set(tagA, SX + 5.0, SY - 1.0, 0, st, txt, 0.15); S.cementTag.set(tagA, CX - 4.6, CY - 1.8, 0, st, txt, -0.15);
    S.drawing.set(P(t, B.s2 - 0.3, B.s2 + 0.4), DX, DY, 0, P(t, B.s2 + 0.1, B.types), P(t, B.drawing - 0.1, B.drawing + 0.3) * (1 - P(t, B.s3, B.s3 + 0.4)) + ok * (1 - P(t, B.s6 - 0.4, B.s6)));
    S.shop.set(P(t, B.shop - 0.5, B.shop) * (1 - P(t, B.written - 0.3, B.written + 0.2)), 15, 7.5, P(t, B.stock - 0.2, B.stock + 0.2));
    S.phone.set(P(t, B.s7 - 0.3, B.s7 + 0.2) * (1 - P(t, B.s8 - 0.5, B.s8 - 0.1)), 15, 6.5, 'call', ((t - B.call) * 1.4) % 1 * P(t, B.call - 0.2, B.call));
    S.tray.set(P(t, B.s8 - 0.3, B.s8 + 0.3), 15, 6.5);
    S.wall.set(0.55, 0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(1, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 1, 'Wrong grade or type', from + 0.4);
    note(env, P(t, B.types - 0.4, B.types) * (1 - P(t, B.s3 - 0.3, B.s3)), 'GRADES AND TYPES', [['chosen by your engineer', INK, P(t, B.chooses - 0.3, B.chooses)], ['written on the drawing', BRAND.orange, P(t, B.drawing - 0.3, B.drawing)]], { sub: '[VERIFY with your engineer]' });
    chip(env, '[as per drawing]', S.drawing.specPt(), P(t, B.drawing + 0.1, B.drawing + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 150, 26);
    note(env, P(t, B.habit - 0.4, B.habit) * (1 - P(t, B.s4 - 0.3, B.s4)), 'ON THE DAY OF BUYING', [['going by habit', '#FFD2CA'], ['or by what the shop has', '#FFD2CA', P(t, B.shop - 0.3, B.shop)]], { kc: '#FF8A7A' });
    chip(env, "doesn't match", S.steelTag.top(), P(t, B.habit, B.habit + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 10, 22);
    chip(env, "doesn't match", S.cementTag.top(), P(t, B.habit + 0.2, B.habit + 0.5) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 10, 22);
    const am = P(t, B.higher - 0.4, B.higher) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, am, 'MYTH', [['higher grade = automatically better?', '#FFD2CA'], ['a lower one may not carry the load', INK, P(t, B.lower - 0.3, B.lower)]], { kc: '#FF8A7A', w: 680 });
    if (am > 0) { ctx.save(); ctx.globalAlpha *= am; cross(ctx, 700, 400, P(t, B.isnt, B.isnt + 0.3), RED, 1.2); ctx.restore(); }
    note(env, P(t, B.take - 0.4, B.take) * (1 - P(t, B.s6 - 0.3, B.s6)), 'BEFORE YOU BUY', [['take the drawing or list to the shop', INK], ['ask for exactly what is written', TEAL, P(t, B.exactly - 0.3, B.exactly)]], { w: 680 });
    chip(env, 'check the mark on the bar', S.steel.end(), P(t, B.bar - 0.3, B.bar) * (1 - P(t, B.bag - 0.6, B.bag - 0.3)), TEAL, 30, 26);
    chip(env, 'check the print on the bag', S.cement.top(), P(t, B.bag - 0.1, B.bag + 0.2) * (1 - P(t, B.s7 - 0.3, B.s7)), TEAL, 30, 26);
    note(env, P(t, B.dealer - 0.4, B.dealer) * (1 - P(t, B.s8 - 0.3, B.s8)), 'DEALER SUGGESTS SOMETHING ELSE?', [['call your engineer first', TEAL, P(t, B.call - 0.3, B.call)]], { w: 680 });
    note(env, P(t, B.sand - 0.4, B.sand) * f, 'SAND · BRICKS · BLOCKS', [['ask your engineer', INK], ['what kind your work needs', TEAL, P(t, B.kind - 0.3, B.kind)]]);
    const tp = S.tray.pts(15, 6.5); ['sand', 'brick', 'block'].forEach((s, i) => chip(env, '\u2713 ' + s, tp[i], P(t, [B.sand, B.bricks, B.blocks][i], [B.sand, B.bricks, B.blocks][i] + 0.3) * f, TEAL, 40, 24));
  }
  return { from, to, keys, update, draw, words: ['grade', 'engineer', 'drawing', 'habit', 'stock', "isn't", 'load', 'exactly', 'bar', 'bag', 'call', 'engineer'] };
};
