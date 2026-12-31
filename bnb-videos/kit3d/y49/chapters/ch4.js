// Y49 chapter 4 — Bags (S4_1–S4_4). The grey cement pile folds away as unbranded bags stack in its place ("rounds up" chip, no count). S4_2: sand and
// stone get blank unit chips "unit · ask your supplier". S4_3: "check the units your local supplier uses". S4_4: a generic mixer drum rolls in at the
// right edge, chip "volume + grade": with ready-mix you order the volume and the grade, the plant handles the split (one line, no comparison).
// [VERIFY: how sand and aggregate are usually sold locally; how the BNB calculator shows each material — supplier / BNB tool owner]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { bags: w('S4_1', 'bags'), count: w('S4_1', 'count'), rounds: w('S4_1', 'rounds'), s2: tl.start('S4_2'), vol: w('S4_2', 'volume'), load: w('S4_2', 'load'), way: w('S4_2', 'way'),
    s3: tl.start('S4_3'), units: w('S4_3', 'units'), order: w('S4_3', 'order'), s4: tl.start('S4_4'), ready: w('S4_4', 'readymix'), vol4: w('S4_4', 'volume'), grade: w('S4_4', 'grade'), plant: w('S4_4', 'plant'), split: w('S4_4', 'split') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.bags, { s: 70, yaw: -0.45 })), HOLD(B.count, Object.assign({}, K.bags, { s: 84, yaw: -0.3 })),
    HOLD(B.s2 + 0.2, Object.assign({}, K.piles, { s: 58, yaw: -0.05, fx: 18, tx: 1180 })), HOLD(B.s3 + 0.2, Object.assign({}, K.piles, { s: 50, yaw: -0.25, fx: 16 })),
    HOLD(B.ready - 0.2, Object.assign({}, K.mixer, { s: 54, yaw: 0.25 })), HOLD(B.plant, Object.assign({}, K.mixer, { s: 60, yaw: 0.4 })), HOLD(to + 0.6, Object.assign({}, K.mixer, { s: 62, yaw: 0.45 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const fold = P(t, B.bags - 0.3, B.count + 0.6);
    C.piles.set([1 - fold, 1, 1], {});
    C.bags.set(7 * P(t, B.bags - 0.1, B.rounds + 0.2) + P(t, B.rounds + 0.2, B.rounds + 0.8));
    C.mixer.set(P(t, B.ready - 0.5, B.ready - 0.2), P(t, B.ready - 0.5, B.ready + 1.0));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Bags', from + 0.4);
    const a1 = P(t, B.bags - 0.3, B.bags + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'CEMENT \u2192 BAGS', [['its share becomes a bag count', INK], ['then it rounds up', BRAND.orange, P(t, B.rounds - 0.4, B.rounds)]]);
    chip(env, 'round up', C.bags.top(8), P(t, B.rounds + 0.4, B.rounds + 0.7) * (1 - P(t, B.s2 - 0.3, B.s2)), TEAL, 10, 24);
    const ua = P(t, B.vol - 0.2, B.vol + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4));
    chip(env, 'unit \u00B7 ask your supplier', C.piles.at(1), ua, '#9C7B4C', 10, 22);
    chip(env, 'unit \u00B7 ask your supplier', C.piles.at(2), P(t, B.load - 0.2, B.load + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), '#4E5A6A', 10, 22);
    const a2 = P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'SAND AND STONE', [['by volume, or by the load', INK]]);
    const a3 = P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'BEFORE YOU ORDER', [['check the units', TEAL], ['your local supplier uses', INK, P(t, B.units - 0.2, B.units + 0.2)]]);
    const a4 = P(t, B.ready - 0.2, B.ready + 0.2) * f;
    note(env, a4, 'READY-MIX INSTEAD?', [['order the volume and the grade', INK, P(t, B.vol4 - 0.4, B.vol4)], ['the plant handles the split', INK, P(t, B.plant - 0.4, B.plant)]], { w: 640 });
    chip(env, 'volume + grade', C.mixer.top, P(t, B.grade - 0.1, B.grade + 0.2) * f, BRAND.orange, 10, 26);
  }
  return { from, to, keys, update, draw, words: ['bags', 'count', 'rounds', 'volume', 'load', 'units', 'supplier', 'readymix', 'grade', 'split'] };
};
