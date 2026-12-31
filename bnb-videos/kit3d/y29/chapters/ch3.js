// Y29 chapter 3 — Services (S3_1–S3_6). S3_2 two meter boxes rise on the pier beside the small gate (family orange, unit sky), one line runs to each
// home's own board; S3_3 one shared red pipe from the family tank, then two separate teal lines, one tank per home; S3_4 roofs lift, the unit's wet
// block slides next to the shared wall (wet areas glow), the access panel on the outside wall opens; S3_5 the drain line, chambers, septic / sewer
// and sump lids glow "for two homes"; S3_6 "ask your local offices early".
// [VERIFY: separate meter for a second unit — local electricity supply company; separate water connection — local body; drain / sump / septic sizing — engineer].
import { W, GREY } from './_ui.js';
import { note, chip, TEAL, RED } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), bills: w('S3_1', 'bills'), sep: w('S3_1', 'separate'), s2: tl.start('S3_2'), meter: w('S3_2', 'meter'), board: w('S3_2', 'board'), tog: w('S3_2', 'together'), gate: w('S3_2', 'gate'), read: w('S3_2', 'read'),
    s3: tl.start('S3_3'), line: w('S3_3', 'line'), tank: w('S3_3', 'tank'), s4: tl.start('S3_4'), kit: w('S3_4', 'kitchen'), close: w('S3_4', 'close'), drain4: w('S3_4', 'drain'), reached: w('S3_4', 'reached'), repair: w('S3_4', 'repair'),
    s5: tl.start('S3_5'), drains: w('S3_5', 'drains'), sump: w('S3_5', 'sump'), septic: w('S3_5', 'septic'), sewer: w('S3_5', 'sewer'), two: w('S3_5', 'two'), s6: tl.start('S3_6'), ask: w('S3_6', 'ask'), early: w('S3_6', 'early') };
  const { famS, rentS } = R.homes;
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 14.5, yaw: -0.45 })), HOLD(B.s2 - 0.2, Object.assign({}, C.wide, { s: 14.8, yaw: -0.5 })),
    HOLD(B.s2 + 1.0, C.gate), HOLD(B.tog - 0.4, Object.assign({}, C.gate, { s: 24.5, yaw: -0.36 })), HOLD(B.tog + 0.6, Object.assign({}, C.front, { s: 15, fx: 17, fy: 14, fz: 4, pitch: 1.02 })),
    HOLD(B.s3 - 0.2, Object.assign({}, C.front, { s: 15.2, yaw: -0.5, fx: 17, fy: 14, fz: 4, pitch: 1.02 })), HOLD(B.s3 + 0.9, C.roof), HOLD(B.s4 - 0.3, Object.assign({}, C.roof, { yaw: -0.58 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.top, { s: 17, fx: 18, fy: 29, yaw: -0.3 })), HOLD(B.reached - 0.4, Object.assign({}, C.top, { s: 17.3, fx: 18, fy: 29, yaw: -0.38 })),
    HOLD(B.reached + 0.8, Object.assign({}, C.back, { s: 17, fy: 34 })), HOLD(B.s6 - 0.3, Object.assign({}, C.back, { s: 17.4, yaw: -2.5, fy: 34 })),
    HOLD(B.s6 + 0.9, Object.assign({}, C.hero, { s: 14.5, yaw: -0.8, tx: 1230 })), HOLD(to + 0.6, Object.assign({}, C.hero, { s: 14.8, yaw: -0.72, tx: 1230 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const out = 1 - P(t, to - 0.8, to);
    rentS.tint(R.RENT, 0.7); famS.tint(R.FAM, 0.35); R.path.set('side', 1);
    R.meters.set(P(t, B.meter - 0.6, B.meter + 0.2)); R.meters.glow(P(t, B.meter, B.meter + 0.4) * out);
    R.elec.set(P(t, B.meter + 0.2, B.board + 0.8)); famS.dbGlow(R.FAM, P(t, B.board - 0.2, B.board + 0.2)); rentS.dbGlow(R.RENT, P(t, B.board, B.board + 0.4));
    // water
    const split = P(t, B.line - 0.2, B.line + 0.3);
    const op0 = P(t, B.s4 - 0.4, B.s4); R.water.shared(P(t, B.s3 - 0.1, B.s3 + 0.8) * (1 - split)); R.water.set(P(t, B.line, B.tank + 0.8) * (1 - op0)); famS.tankTint(TEAL, P(t, B.tank - 0.3, B.tank + 0.3) * out); rentS.tankTint(TEAL, P(t, B.tank - 0.3, B.tank + 0.3) * out);
    // plumbing
    const op = P(t, B.s4 - 0.2, B.s4 + 0.8) * (1 - P(t, B.s6 - 0.2, B.s6 + 0.6)); famS.open(op); rentS.open(op);
    if (t > B.s4 - 0.3) { R.wet.slide(P(t, B.close - 0.5, B.close + 0.6)); R.wet.glow(P(t, B.close, B.close + 0.4) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.3))); } else R.wet.slide(0);
    R.drain.set(P(t, B.drain4 - 0.4, B.drain4 + 0.8)); R.access.open(P(t, B.repair - 0.3, B.repair + 0.4) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.2))); R.access.glow(P(t, B.reached - 0.3, B.reached + 0.2) * out);
    R.drain.glow(P(t, B.drains - 0.3, B.drains + 0.2) * out);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Services', from + 0.4);
    const a1 = P(t, B.bills - 0.4, B.bills) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) note(env, a1, 'MOST ARGUMENTS ARE ABOUT', [{ s: 'bills and water', size: 42, c: '#FFD2CA' }, { s: 'separate them from day one', size: 36, c: BRAND.orange, a: P(t, B.sep - 0.3, B.sep) }], { w: 560 });
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    if (a2 > 0.01) note(env, a2, 'ELECTRICITY', [{ s: 'a separate meter for the unit', size: 34, tick: P(t, B.meter, B.meter + 0.3) }, { s: 'its own board inside', size: 34, a: P(t, B.board - 0.3, B.board), tick: P(t, B.board, B.board + 0.3) },
      { s: 'both meters on one wall by the gate', size: 30, c: BRAND.orange, a: P(t, B.tog - 0.3, B.tog), tick: P(t, B.read, B.read + 0.3) }], { w: 600 });
    chip(env, 'two meters, one wall', [21, -0.6, 6.4], BRAND.orange, P(t, B.meter, B.meter + 0.3) * (1 - P(t, B.tog + 0.4, B.tog + 0.8)) * f, 22, -20);
    chip(env, 'family board', [16.8, 8.6, 6.5], BRAND.orange, P(t, B.board, B.board + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f, 20);
    chip(env, 'unit board', [21.6, 20.6, 6.5], '#2F5F92', P(t, B.board + 0.2, B.board + 0.5) * (1 - P(t, B.s3 - 0.3, B.s3)) * f, 20);
    const a3 = P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a3 > 0.01) note(env, a3, 'WATER', [{ s: 'one shared line', size: 36, c: '#FFD2CA', cross: P(t, B.line - 0.2, B.line + 0.15) }, { s: 'each home, its own line', size: 38, a: P(t, B.line - 0.3, B.line), tick: P(t, B.line, B.line + 0.3) },
      { s: 'its own tank, if possible', size: 36, a: P(t, B.tank - 0.3, B.tank), tick: P(t, B.tank, B.tank + 0.3) }], { w: 560 });
    chip(env, 'shared pipe \u2715', [12, 26.5, 11], RED, P(t, B.s3 + 0.3, B.s3 + 0.6) * (1 - P(t, B.line - 0.1, B.line + 0.2)) * f, 22);
    chip(env, 'own tank', famS.tank.pt, '#1E9C8C', P(t, B.tank, B.tank + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f, 20);
    chip(env, 'own tank', rentS.tank.pt, '#1E9C8C', P(t, B.tank + 0.15, B.tank + 0.45) * (1 - P(t, B.s4 - 0.3, B.s4)) * f, 20);
    const a4 = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (a4 > 0.01) note(env, a4, 'PLUMBING', [{ s: 'unit kitchen + bath close to', size: 34, a: P(t, B.kit - 0.3, B.kit) }, { s: 'your wet areas or the drain', size: 34, c: BRAND.orange, a: P(t, B.close - 0.3, B.close), tick: P(t, B.drain4, B.drain4 + 0.3) },
      { s: 'repair a pipe without', size: 32, a: P(t, B.reached - 0.3, B.reached) }, { s: 'entering the other home', size: 32, c: TEAL, a: P(t, B.repair - 0.3, B.repair), tick: P(t, B.repair, B.repair + 0.3) }], { w: 560 });
    chip(env, 'wet areas side by side', [19.5, 30, 3], '#1E9C8C', P(t, B.close + 0.3, B.close + 0.6) * (1 - P(t, B.reached - 0.4, B.reached)) * f, 22);
    chip(env, 'access panel', R.access.pt, BRAND.orange, P(t, B.repair, B.repair + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)) * f, 22, -40);
    const a5 = P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f;
    if (a5 > 0.01) note(env, a5, 'PLAN FOR TWO HOMES', [{ s: 'drains', size: 36, a: P(t, B.drains - 0.3, B.drains), tick: P(t, B.drains, B.drains + 0.3) }, { s: 'sump', size: 36, a: P(t, B.sump - 0.3, B.sump), tick: P(t, B.sump, B.sump + 0.3) },
      { s: 'septic tank or sewer', size: 36, a: P(t, B.septic - 0.3, B.septic), tick: P(t, B.sewer, B.sewer + 0.3) }, { s: 'for two homes, not one', size: 36, c: BRAND.orange, a: P(t, B.two - 0.3, B.two) }], { w: 520 });
    chip(env, 'drain line', R.drain.pt, '#1E9C8C', P(t, B.drains, B.drains + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f, 20);
    chip(env, 'sump', R.drain.sump, '#2F5F92', P(t, B.sump, B.sump + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f, 20, -20);
    chip(env, 'septic / sewer', R.drain.septic, '#2F5F92', P(t, B.septic, B.septic + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f, 20, -20);
    const a6 = P(t, B.s6 - 0.1, B.s6 + 0.3) * f;
    if (a6 > 0.01) note(env, a6, 'ASK EARLY', [{ s: 'how separate connections work', size: 34 }, { s: 'your local electricity', size: 36, c: BRAND.orange }, { s: 'and water offices', size: 36, c: BRAND.orange },
      { s: '[rules differ by town]', size: 20, f: 'Inter', c: GREY, a: P(t, B.early - 0.3, B.early) }], { w: 560 });
  }
  return { from, to, keys, update, draw, words: ['bills', 'water', 'separate', 'meter', 'board', 'together', 'line', 'tank', 'close', 'drain', 'repair', 'sump', 'septic', 'two', 'early'] };
};
