// Y57 chapter 5 — Red flags (S5_1–S5_4). The checklist board shakes gently; a red pennant pops up on its last, still-empty row ("an empty box is a
// red flag"); four small red flag cards rise around the plot: PAPERS DON'T MATCH · SURVEY NO. CHANGES · NO ORIGINALS / NO WAITING · PRICE FAR BELOW;
// S5_4 "don't fill the gap with trust": the flag cards fly to the advocate desk, the pennant drops and the last row ticks teal; a small "see Y55" chip.
// [VERIFY: red-flag wording — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD, O, ctx } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { red: w('S5_1', 'red'), box: w('S5_1', 'box'), empty: w('S5_1', 'empty'), flag: w('S5_1', 'flag'), s2: tl.start('S5_2'), match: w('S5_2', 'match'), survey: w('S5_2', 'survey'), changes: w('S5_2', 'changes'),
    s3: tl.start('S5_3'), orig: w('S5_3', 'originals'), wait: w('S5_3', 'wait'), price: w('S5_3', 'price'), nearby: w('S5_3', 'nearby'), s4: tl.start('S5_4'), gap: w('S5_4', 'gap'), trust: w('S5_4', 'trust'),
    stop: w('S5_4', 'stop'), adv: w('S5_4', 'advocate'), scams: w('S5_4', 'scams'), video: w('S5_4', 'video') };
  env.tickAt[4] = B.adv + 0.5;
  const FL = [['PAPERS DON\u2019T', 'MATCH', B.match, [9.5, 9.0, 5.0]], ['SURVEY NO.', 'CHANGES', B.survey, [15.5, 8.6, 5.6]], ['NO ORIGINALS', 'NO WAITING', B.orig, [21.5, 9.0, 5.0]], ['PRICE FAR', 'BELOW NEARBY', B.price, [15.5, 11.5, 8.6]]];
  const DESK = [5.4, 32.9, 3.0];
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.board, { s: 60, yaw: -0.3 })), HOLD(B.empty - 0.2, Object.assign({}, K.board, { s: 72, yaw: -0.2, fz: 5.5 })),
    HOLD(B.s2 + 0.2, Object.assign({}, K.board, { s: 70, yaw: -0.25, fz: 5.5 })), HOLD(B.match + 0.6, Object.assign({}, K.plot, { s: 60, yaw: -0.4, fx: 14, fy: 9.5, fz: 5.8, ty: 600 })), HOLD(B.price - 0.3, Object.assign({}, K.plot, { s: 56, yaw: -0.25, fx: 15.5, fy: 10, fz: 6.4, ty: 620 })),
    HOLD(B.adv - 0.4, Object.assign({}, K.wide, { s: 21, yaw: -0.35, fx: 14, fy: 27, fz: 4, tx: 1100 })), HOLD(to + 0.5, Object.assign({}, K.board, { s: 58, yaw: -0.25, fz: 5.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const fl = P(t, B.empty - 0.1, B.empty + 0.3) * (1 - P(t, B.adv, B.adv + 0.5));
    env.boardSt = { flag: [0, 0, 0, 0, fl], hl: [0, 0, 0, 0, fl], shake: U.bump(t, from + 1.2, 0.5) + 0.6 * U.bump(t, B.empty + 0.2, 0.25) };
    FL.forEach(([a, b, t0, pos], i) => { const c = G.wide[i]; c.paint('f' + i, (x, cw, ch) => G.paint.flag(x, cw, ch, a, b)); const k = U.easeInOut(P(t, B.stop + i * 0.15, B.adv + 0.4 + i * 0.15));
      c.set(P(t, t0 - 0.5, t0) * (1 - P(t, B.adv + 0.3 + i * 0.15, B.adv + 0.5 + i * 0.15)), [U.lerp(pos[0], DESK[0], k), U.lerp(pos[1], DESK[1], k), U.lerp(pos[2], DESK[2] + 0.2 * i, k) + 2.5 * Math.sin(Math.PI * k)],
        { w: 4.4, rotY: 0.35, tilt: U.lerp(-0.1, -1.4, k), roll: 0.04 * (i - 1.5), scale: 1 - 0.55 * k }); });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Red flags', from + 0.4);
    note(env, P(t, B.box - 0.4, B.box) * (1 - P(t, B.s2 - 0.3, B.s2)), 'ANY BOX THAT STAYS EMPTY', [['is a red flag', RED, P(t, B.flag - 0.4, B.flag)]], { w: 640 });
    chip(env, 'still empty', G.board.row(4, 0.62), P(t, B.empty + 0.1, B.empty + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), RED, -40, 24);
    note(env, P(t, B.match - 0.4, B.match) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WATCH FOR', [['papers that don\u2019t match', INK, P(t, B.match - 0.4, B.match)], ['a seller who won\u2019t wait', INK, P(t, B.wait - 0.4, B.wait)], ['a price far below nearby', INK, P(t, B.price - 0.4, B.price)]], { kc: '#FF8A78', w: 640 });
    note(env, P(t, B.gap - 0.4, B.gap) * (1 - P(t, B.scams - 0.5, B.scams - 0.2)), 'DON\u2019T FILL THE GAP WITH TRUST', [['stop, and ask your advocate', '#7FE0D6', P(t, B.stop - 0.3, B.stop)]], { kc: TEAL, w: 700, sub: '[red flags: confirm with your advocate]' });
    const ka = P(t, B.scams - 0.3, B.scams + 0.1) * f; if (ka > 0.01) note(env, ka, 'HOW COMMON SCAMS WORK', [['see our property scams video', INK]], { w: 660 });
    chip(env, 'see Y55 \u00B7 property scams', G.board.top(), P(t, B.scams, B.scams + 0.3) * f, '#2F5F92', 0, 20);
    void O; void ctx; void BRAND;
  }
  return { from, to, keys, update, draw, words: ['red', 'flags', 'flag', 'empty', 'match', 'survey', 'originals', 'price', 'trust', 'stop', 'advocate'] };
};
