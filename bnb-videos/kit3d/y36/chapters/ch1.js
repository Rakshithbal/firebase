// Y36 chapter 1 — What it is (S1_1–S1_5). A blank LAND RECORD card lifts off the farm patch ("use: agriculture"); on "change that use" the patch MORPHS
// (the furrows and tufts sink in a sweep across the plot, the green turns to sand), orange boundary pegs + a string line rise and a house outline draws:
// "Farmland → building land". S1_3 the CONVERSION ORDER · SAMPLE board stands up ("Deputy Commissioner's office"); S1_4 its three blank fields light in
// turn (survey no., area converted, new use); S1_5 a "RULES CHANGE · CHECK CURRENT" card. [VERIFY: who issues orders today, recent changes, what an order states — advocate / revenue department]
import { W, chip, note } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, C = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { rec: w('S1_1', 'recorded'), rev: w('S1_1', 'revenue'), agri: w('S1_1', 'agriculture'), s2: tl.start('S1_2'), homes: w('S1_2', 'homes'), applies: w('S1_2', 'applies'), change: w('S1_2', 'change'),
    s3: tl.start('S1_3'), order: w('S1_3', 'order'), deputy: w('S1_3', 'deputy'), dc: w('S1_3', 'dc'), s4: tl.start('S1_4'), survey: w('S1_4', 'survey'), area: w('S1_4', 'area'), use: w('S1_4', 'use'), resi: w('S1_4', 'residential'),
    s5: tl.start('S1_5'), changed: w('S1_5', 'changed'), rules: w('S1_5', 'rules') };
  const K = G.cams;
  const MORPH0 = B.applies - 0.3, MORPH1 = Math.min(B.applies + 2.6, B.s3 - 0.4);
  const keys = [HOLD(from + 0.6, C(K.plot, { s: 44, yaw: -0.2, pitch: 1.05, fx: 9, fy: 20, fz: 4.6, tx: 1180, ty: 540 })), HOLD(B.agri, C(K.plot, { s: 52, yaw: -0.32, pitch: 1.05, fx: 9, fy: 20, fz: 5, tx: 1180, ty: 540 })),
    HOLD(B.s2 + 0.3, C(K.low, { s: 20, yaw: -0.5, pitch: 0.75 })), HOLD(MORPH1, C(K.low, { s: 22, yaw: -0.3, pitch: 0.8 })),
    HOLD(B.s3 + 1.0, C(K.order, { s: 46, yaw: -0.35 })), HOLD(B.dc, C(K.order, { s: 50, yaw: -0.2 })),
    HOLD(B.s4 + 0.2, C(K.order, { s: 60, yaw: -0.08, fz: 5.2 })), HOLD(B.resi + 0.3, C(K.order, { s: 64, yaw: 0.02, fz: 5.2 })),
    HOLD(B.s5 + 0.3, C(K.order, { s: 42, yaw: -0.2, fx: 11.5, fy: 14, fz: 5, tx: 1180 })), HOLD(to + 0.5, C(K.order, { s: 40, yaw: -0.35, fx: 11.5, fy: 14, fz: 5, tx: 1180 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const m = P(t, MORPH0, MORPH1); G.field.set(1, m); G.stone.set(1);
    G.pegs.set(P(t, MORPH0 + 1.8, MORPH1 + 0.8)); G.houseOutline.set(P(t, MORPH1 - 0.6, MORPH1 + 1.2));
    const rc = G.docs[0]; const hu = P(t, B.agri - 0.3, B.agri + 0.1); rc.paint('rec' + Math.round(hu * 10), (x, cw, ch) => G.paintRecord(x, cw, ch, [0, 0, hu]));
    const lift = U.easeOut(P(t, from + 0.3, B.rec + 0.3));
    rc.set(P(t, from + 0.2, from + 0.8) * (1 - P(t, B.change - 0.2, B.change + 0.4)), [9, 20, 0.8 + 4.2 * lift], { w: 4.6, h: 5.8, rotY: -0.1, tilt: -0.1 - 1.3 * (1 - lift), color: '#E5DCCD' });
    const hl = [P(t, B.survey - 0.2, B.survey + 0.2), P(t, B.area - 0.2, B.area + 0.2), P(t, B.use - 0.2, B.use + 0.2)].map((v) => v * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3)));
    G.order.redraw('o' + hl.map((v) => Math.round(v * 10)).join(''), hl, 0, BRAND.orange); G.order.set(P(t, B.order - 0.5, B.order + 0.4));
    const ru = G.sq[1]; ru.paint('ru', (x, cw, ch) => G.paintRules(x, cw, ch));
    ru.set(P(t, B.changed - 0.4, B.changed + 0.2), [16, 13, 5 + 0.15 * Math.sin(t * 1.4)], { w: 3.8, h: 3.8, rotY: -0.3, color: '#E5DCCD' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What it is', from + 0.4);
    note(env, P(t, B.rec - 0.4, B.rec) * (1 - P(t, B.s2 - 0.3, B.s2)), 'EVERY PIECE OF LAND', [['has a recorded use', INK], ['in the revenue records', BRAND.orange, P(t, B.rev - 0.4, B.rev)]]);
    chip(env, 'use: agriculture', G.docs[0].at(0.5, 0.92), P(t, B.agri - 0.2, B.agri + 0.2) * (1 - P(t, B.change - 0.3, B.change)), '#4E7F3A', 10, 26);
    note(env, P(t, B.homes - 0.4, B.homes) * (1 - P(t, B.s3 - 0.3, B.s3)), 'TO USE IT FOR HOMES', [['the owner applies to change the use', INK], ['Farmland \u2192 building land', BRAND.orange, P(t, B.change - 0.2, B.change + 0.3)]], { w: 680 });
    note(env, P(t, B.order - 0.4, B.order) * (1 - P(t, B.s4 - 0.3, B.s4)), 'IN MANY CASES', [['the order has come from', INK], ["the Deputy Commissioner's office", BRAND.orange, P(t, B.deputy - 0.4, B.deputy)]], { w: 680, sub: '[check who issues it today]' });
    chip(env, 'DC conversion', G.order.top(), P(t, B.dc - 0.2, B.dc + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 10, 28);
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THE ORDER NAMES', [['survey number · area converted', INK], ['the new use, e.g. residential', BRAND.orange, P(t, B.use - 0.4, B.use)]], { w: 660 });
    note(env, P(t, B.changed - 0.4, B.changed) * f, 'THE PROCESS HAS CHANGED', [['in recent years', INK], ['always check the current rules', BRAND.orange, P(t, B.rules - 0.4, B.rules)]], { sub: '[confirm with the revenue department]' });
  }
  return { from, to, keys, update, draw, words: ['revenue', 'agriculture', 'change', 'deputy', 'survey', 'area', 'residential', 'rules'] };
};
