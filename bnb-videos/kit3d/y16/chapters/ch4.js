// Y16 chapter 4 — Services (S4_1–S4_6). S4_2 the meter board rises by the entrance (one meter per home, floor colours) and three colour-coded
// lines run to each flat's own board; S4_3 one shared red pipe from the roof, then three separate teal lines from one tank per home; S4_4 the service
// shaft beside the stacked bathrooms glows; S4_5 its access panels light (repair from outside); S4_6 "planned for three homes" + ask your offices.
// [VERIFY: separate meters per unit — local electricity supply company; separate water connections — local body; pipe and drain sizing — engineer].
import { W, pill, GREY } from './_ui.js';
import { note, TEAL, RED } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { sep: w('S4_1', 'separate'), s2: tl.start('S4_2'), meter: w('S4_2', 'meter'), board: w('S4_2', 'board'), tog: w('S4_2', 'together'), read: w('S4_2', 'read'),
    s3: tl.start('S4_3'), line: w('S4_3', 'line'), tank: w('S4_3', 'tank'), empty: w('S4_3', 'empty'), s4: tl.start('S4_4'), stack: w('S4_4', 'stack'), shaft: w('S4_4', 'shaft'), outside: w('S4_4', 'outside'),
    s5: tl.start('S4_5'), leak: w('S4_5', 'leak'), wall: w('S4_5', 'wall'), s6: tl.start('S4_6'), three: w('S4_6', 'three'), ask: w('S4_6', 'ask'), area: w('S4_6', 'area') };
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 12, yaw: -0.45 })), HOLD(B.s2 - 0.2, Object.assign({}, C.wide, { s: 12.5, yaw: -0.5 })), HOLD(B.s2 + 1.0, C.meters),
    HOLD(B.board - 0.3, Object.assign({}, C.meters, { s: 27, yaw: -0.36 })), HOLD(B.board + 0.9, Object.assign({}, C.front, { s: 10, yaw: -0.3, fx: 17, fy: 10, fz: 12, tx: 1180 })),
    HOLD(B.s3 - 0.2, Object.assign({}, C.front, { s: 10.2, yaw: -0.36, fx: 17, fy: 10, fz: 12, tx: 1180 })), HOLD(B.s3 + 1.0, Object.assign({}, C.shaft, { s: 9.6, fz: 20, fy: 26 })),
    HOLD(B.s4 - 0.2, Object.assign({}, C.shaft, { s: 9.8, fz: 20, fy: 26, yaw: -0.9 })), HOLD(B.s4 + 1.0, C.shaft), HOLD(B.s6 - 0.2, Object.assign({}, C.shaft, { s: 15.5, yaw: -1.05 })),
    HOLD(B.s6 + 1.0, Object.assign({}, C.hero, { s: 11.5, yaw: -0.8, tx: 1230 })), HOLD(to + 0.6, Object.assign({}, C.hero, { s: 11.8, yaw: -0.72, tx: 1230 }))];
  const inWin = (t) => t >= from && t < to;
  const split = (t) => P(t, B.line - 0.2, B.line + 0.3);
  function update(t) {
    if (!inWin(t)) return; const out = 1 - P(t, to - 0.8, to);
    R.meters.set(P(t, B.meter - 0.6, B.meter + 0.3)); R.meters.glow(P(t, B.meter, B.meter + 0.4) * out);
    R.elec.set(P(t, B.meter + 0.2, B.board + 0.8)); [0, 1, 2].forEach((k) => { R.floors[k].dbGlow(R.FLOOR_COL[k], P(t, B.board - 0.2 + k * 0.2, B.board + 0.2 + k * 0.2)); R.floors[k].tint(R.FLOOR_COL[k], 0.7 * P(t, B.board, B.board + 0.6) * out); });
    R.ghost.set(0.5 * P(t, B.s3 - 0.4, B.s3 + 0.4) * (1 - P(t, B.s6 + 0.2, B.s6 + 1.0)));
    R.roof.tanks.set(P(t, B.s3 - 0.6, B.s3 + 0.2)); R.roof.tanks.tint(P(t, B.tank - 0.3, B.tank + 0.3)); R.roof.solar.set(1);
    R.water.shared(P(t, B.s3 - 0.2, B.s3 + 1.0) * (1 - split(t))); R.water.set(P(t, B.line, B.tank + 0.8));
    R.shaft.glow(P(t, B.shaft - 0.3, B.shaft + 0.2) * (1 - P(t, B.s6 + 0.2, B.s6 + 1.0))); R.shaft.panels(P(t, B.outside - 0.2, B.outside + 0.3) * (1 - P(t, B.s6 + 0.2, B.s6 + 1.0)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Services', from + 0.4);
    const a1 = P(t, B.sep - 0.5, B.sep - 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) note(env, a1, 'SHARED SERVICES', [{ s: 'are where problems start', size: 36 }, { s: 'keep them separate', size: 40, c: BRAND.orange }, { s: 'from the beginning', size: 34, c: '#E9DED3' }], { w: 560 });
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    if (a2 > 0.01) note(env, a2, 'ELECTRICITY', [{ s: 'a separate meter per home', size: 36, tick: P(t, B.meter, B.meter + 0.3) }, { s: 'its own board in the flat', size: 36, a: P(t, B.board - 0.3, B.board), tick: P(t, B.board, B.board + 0.3) },
      { s: 'meters together by the entrance', size: 32, c: BRAND.orange, a: P(t, B.tog - 0.3, B.tog), tick: P(t, B.read, B.read + 0.3) }], { w: 620 });
    const ma = P(t, B.meter, B.meter + 0.3) * (1 - P(t, B.board + 0.4, B.board + 0.8)) * f; if (ma > 0) { const p = env.scr(R.meters.pos[0], R.meters.pos[1], 6.2); O.tag('one meter per home', p[0], p[1] - 30, 22, '#fff', BRAND.orange, ma, U.backOut(ma)); }
    [0, 1, 2].forEach((k) => { const a = P(t, B.board + 0.2 * k, B.board + 0.3 + 0.2 * k) * (1 - P(t, B.s3 - 0.3, B.s3)) * f; if (a > 0) { const p = env.scr(13, 9.6, R.zb(k) + 7.2); O.tag(['owner', 'flat 2', 'flat 3'][k] + ' board', p[0], p[1], 20, k === 0 ? '#fff' : '#0E2440', R.FLOOR_COL[k], a, U.backOut(a)); } });
    const a3 = P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a3 > 0.01) note(env, a3, 'WATER', [{ s: 'one shared line', size: 34, c: '#FFD2CA', cross: P(t, B.line - 0.2, B.line + 0.15) }, { s: 'its own supply line', size: 38, a: P(t, B.line - 0.3, B.line), tick: P(t, B.line, B.line + 0.3) },
      { s: 'its own tank or section', size: 36, a: P(t, B.tank - 0.3, B.tank), tick: P(t, B.tank, B.tank + 0.3) }, { s: 'one family can\u2019t empty another\u2019s', size: 28, c: '#E9DED3', a: P(t, B.empty - 0.4, B.empty) }], { w: 600 });
    const sa = P(t, B.s3 + 0.2, B.s3 + 0.5) * (1 - P(t, B.line - 0.1, B.line + 0.2)) * f; if (sa > 0) { const p = env.scr(24.6, 23.6, R.zb(2) + 2); O.tag('one shared pipe \u2715', p[0], p[1], 22, '#fff', RED, sa, U.backOut(sa)); }
    const a4 = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f;
    if (a4 > 0.01) note(env, a4, 'PLUMBING', [{ s: 'stack kitchens + bathrooms', size: 34, tick: P(t, B.stack, B.stack + 0.3) }, { s: 'pipes in a shaft you can', size: 34, a: P(t, B.shaft - 0.3, B.shaft) },
      { s: 'reach from outside the flats', size: 34, c: BRAND.orange, a: P(t, B.outside - 0.3, B.outside), tick: P(t, B.outside, B.outside + 0.3) }, { s: 'fix a leak without breaking a wall', size: 28, c: '#E9DED3', a: P(t, B.leak - 0.3, B.leak) }], { w: 600 });
    const pa = P(t, B.outside, B.outside + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f; if (pa > 0) { const p = env.scr(...R.shaft.panel[1]); O.tag('access panel', p[0] + 80, p[1], 22, '#fff', BRAND.orange, pa, U.backOut(pa)); }
    const sh = P(t, B.shaft, B.shaft + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f; if (sh > 0) { const p = env.scr(24.6, 23.6, R.RT + 2.4); O.tag('service shaft', p[0], p[1], 22, '#fff', '#1E9C8C', sh, U.backOut(sh)); }
    const a6 = P(t, B.s6 - 0.1, B.s6 + 0.3) * f;
    if (a6 > 0.01) note(env, a6, 'DRAINS + RAINWATER PIPES', [{ s: 'planned for three homes', size: 38, c: BRAND.orange, a: P(t, B.three - 0.4, B.three) }, { s: 'not one', size: 34, c: '#E9DED3' },
      { s: '[ask your engineer + local electricity and water offices]', size: 19, f: 'Inter', c: GREY, a: P(t, B.ask - 0.4, B.ask) }], { w: 620 });
  }
  return { from, to, keys, update, draw, words: ['separate', 'meter', 'board', 'line', 'tank', 'shaft', 'outside', 'three'] };
};
