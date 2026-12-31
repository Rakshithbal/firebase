// Y22 chapter 4 — Wastage (S4_1–S4_5). The truck backs in, the tailgate drops, a few bricks tumble off and crack into a small broken-brick pile; at the
// wall's end a cut brick (orange cut face) and its offcut. The order stack gets a thin orange extra layer: "+ wastage". Depends on quality · handling ·
// cutting. Calculator board: wastage field — "ask your engineer or supplier". A second red layer ("counted twice") lifts away: count it once (teal).
// [VERIFY: wastage depends on brick quality, handling and cutting; count it once — engineer]. No percentages.
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { waste: w('S4_1', 'wastage'), brk: w('S4_1', 'break'), truck: w('S4_1', 'truck'), unl: w('S4_1', 'unloading'), cuts: w('S4_1', 'cuts'), corners: w('S4_1', 'corners'),
    s2: tl.start('S4_2'), extra: w('S4_2', 'extra'), s3: tl.start('S4_3'), qual: w('S4_3', 'quality'), hand: w('S4_3', "handled"), cut: w('S4_3', 'cutting'),
    s4: tl.start('S4_4'), eng: w('S4_4', 'engineer'), allow: w('S4_4', 'allowance'), s5: tl.start('S4_5'), once: w('S4_5', 'once'), quote: w('S4_5', "contractor's"), again: w('S4_5', 'again') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.truck, { s: 50, yaw: -0.4 })), HOLD(B.unl, Object.assign({}, K.truck, { s: 58, yaw: -0.6, fx: 4.5 })), HOLD(B.cuts - 1.1, Object.assign({}, K.truck, { s: 58, yaw: -0.66, fx: 4.5 })),
    HOLD(B.cuts + 0.2, K.corner), HOLD(B.s2 - 0.9, Object.assign({}, K.corner, { yaw: 0.6 })), HOLD(B.s2 + 0.4, K.order), HOLD(B.s3 + 1.0, Object.assign({}, K.order, { s: 58, yaw: 0.05 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.calc, { yaw: -0.3 })), HOLD(B.s5 + 0.2, Object.assign({}, K.order, { s: 60, yaw: 0.3 })), HOLD(to + 0.6, Object.assign({}, K.order, { s: 62, yaw: 0.12 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const tx = 9.5 - 2.5 * (1 - U.easeOut(P(t, from, B.brk)));
    C.truck.set(P(t, from, from + 0.6), tx, P(t, B.truck - 0.2, B.truck + 0.6), 1 - 0.25 * P(t, B.unl - 0.2, B.unl + 1.2));
    C.tumble.set(P(t, B.unl - 0.4, B.unl + 1.8), tx); C.pile.set(0.35 + 0.65 * P(t, B.brk - 0.2, B.cuts));
    C.cut.set(P(t, B.cuts - 0.3, B.corners + 0.6));
    const e2 = P(t, B.quote - 0.2, B.quote + 0.5), away = P(t, B.again + 0.2, B.again + 1.2);
    C.orderStack.set(P(t, B.s2 - 0.6, B.s2), P(t, B.extra - 0.3, B.extra + 0.5), e2, away);
    C.calc.set(P(t, B.s4 - 0.9, B.s4 - 0.1) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.6))); C.calc.redraw('c4' + (t > B.s4 - 0.6), t > B.s4 - 0.6 ? 6 : -1, 6);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Wastage', from + 0.4);
    const a1 = P(t, B.brk - 0.4, B.brk) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'SOME BRICKS BREAK', [['on the truck \u00B7 while unloading', INK, P(t, B.truck - 0.4, B.truck)], ['when cut for corners and ends', INK, P(t, B.cuts - 0.4, B.cuts)]]);
    chip(env, 'broken', C.pile.at, P(t, B.unl + 0.6, B.unl + 1.0) * (1 - P(t, B.cuts - 0.4, B.cuts)), '#7D7770', 30, 24);
    chip(env, 'cut to fit', C.cut.at, P(t, B.corners - 0.2, B.corners + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)), BRAND.orange, 30, 24);
    const a2 = P(t, B.extra - 0.4, B.extra) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, '+ WASTAGE', [['a small extra on top', BRAND.orange], ['depends on quality \u00B7 handling \u00B7 cutting', INK, P(t, B.qual - 0.4, B.qual)]], { w: 680 });
    chip(env, '+ wastage', C.orderStack.top, P(t, B.extra + 0.1, B.extra + 0.5) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 10, 24);
    const a3 = P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'HOW MUCH?', [['ask your engineer or supplier', INK, P(t, B.eng - 0.4, B.eng)], ['what allowance suits your bricks', INK, P(t, B.allow - 0.4, B.allow)]]);
    const a4 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f, away = P(t, B.again + 0.2, B.again + 1.0);
    note(env, a4, 'COUNT IT ONLY ONCE', [['already in the quote?', INK, P(t, B.quote - 0.4, B.quote)], ['don\u2019t add it again', TEAL, P(t, B.again - 0.4, B.again)]]);
    chip(env, 'counted twice', C.orderStack.top, P(t, B.quote + 0.3, B.quote + 0.7) * (1 - away), RED, 10, 24);
    chip(env, 'once', C.orderStack.top, P(t, B.again + 0.9, B.again + 1.3) * f, TEAL, 10, 24);
  }
  return { from, to, keys, update, draw, words: ['wastage', 'break', 'cuts', 'extra', 'quality', 'once', 'again'] };
};
