// Y24 chapter 1 — What it is (S1_1–S1_5). Signboard close-up: "official minimum value · fixed by the state government". S1_2 the front of the plot
// splits into three generic area zones (tinted strips, no real map), each with a small blank area sign; chips "street · property type · land or building".
// S1_3 a calendar card (no dates) flips: "revised from time to time". S1_4 "the official floor price"; S1_5 "not the price you must pay — the value used
// to work out duty". [VERIFY: who fixes it, variation, revision — advocate]
import { W, chip, note } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { min: w('S1_1', 'minimum'), gov: w('S1_1', 'government'), s2: tl.start('S1_2'), area: w('S1_2', 'area'), street: w('S1_2', 'street'), type: w('S1_2', 'type'), land: w('S1_2', 'land'),
    s3: tl.start('S1_3'), rev: w('S1_3', 'revises'), s4: tl.start('S1_4'), floor: w('S1_4', 'floor'), s5: tl.start('S1_5'), not: w('S1_5', 'not'), duty: w('S1_5', 'duty') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.sign, { s: 60, yaw: -0.15 })), HOLD(B.gov, Object.assign({}, K.sign, { s: 69, yaw: -0.3 })),
    HOLD(B.s2 + 0.3, K.zones), HOLD(B.land + 0.4, Object.assign({}, K.zones, { s: 30, yaw: -0.15 })),
    HOLD(B.s3 + 0.2, Object.assign({}, K.front, { s: 48, fx: 15, fy: 10, fz: 5.5, yaw: -0.3 })), HOLD(B.s4 + 0.3, Object.assign({}, K.sign, { s: 45, yaw: -0.4, fx: 11, fy: 25 })),
    HOLD(B.s5 + 0.3, Object.assign({}, K.wide, { s: 21, yaw: -0.35 })), HOLD(to + 0.5, Object.assign({}, K.wide, { s: 21.5, yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.zone.set(P(t, B.area - 0.3, B.street + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.4)));
    const cal = G.cards[0]; const fl = P(t, B.rev - 0.1, B.rev + 0.7); cal.paint('cal' + Math.round(fl * 12), (x, cw, ch) => env.G.paintCalendar(x, cw, ch, fl));
    cal.set(P(t, B.s3 - 0.3, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)), [15, 10, 4.4], { w: 4.6, h: 4.6, rotY: 0.1, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What it is', from + 0.4);
    const a1 = P(t, B.min - 0.4, B.min) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'GUIDANCE VALUE', [['official minimum value', BRAND.orange], ['fixed by the state government', INK, P(t, B.gov - 0.4, B.gov)]], { sub: '[confirm with an advocate]' });
    const zf = 1 - P(t, B.s3 - 0.3, B.s3);
    note(env, P(t, B.area - 0.3, B.area + 0.1) * zf, 'SET AREA BY AREA', [['it can differ by', INK]]);
    const Z = G.zone.list;
    chip(env, 'street', Z[0].s.top(), P(t, B.street - 0.2, B.street + 0.2) * zf, '#2F5F92', 10, 26);
    chip(env, 'property type', Z[1].s.top(), P(t, B.type - 0.2, B.type + 0.2) * zf, '#5A3F8C', 10, 26);
    chip(env, 'land or building', Z[2].s.top(), P(t, B.land - 0.2, B.land + 0.2) * zf, '#2F7F6E', 10, 26);
    const a3 = P(t, B.rev - 0.3, B.rev + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    chip(env, 'revised from time to time', [15, 10, 7.6], a3, BRAND.orange, 20, 28);
    note(env, P(t, B.floor - 0.5, B.floor) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THINK OF IT AS', [['the official floor price', BRAND.orange], ['registration starts from', INK]]);
    note(env, P(t, B.not - 0.4, B.not) * f, 'NOT THE PRICE YOU MUST PAY', [['the value the government uses', INK], ['to work out duty', BRAND.orange, P(t, B.duty - 0.4, B.duty)]]);
  }
  return { from, to, keys, update, draw, words: ['minimum', 'government', 'area', 'street', 'revises', 'floor', 'duty'] };
};
