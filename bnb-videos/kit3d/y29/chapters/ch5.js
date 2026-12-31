// Y29 chapter 5 — Approvals (S5_1–S5_5). S5_1 "home 1 · home 2" chips on the side layout; S5_2 a SAMPLE approvals board rises in the front yard,
// chips "setbacks · coverage · parking · number of homes" pop on their words, then "second kitchen · rear building"; S5_3 a teal stamp
// "APPROVED AS 2 HOMES" lands on "approved", a red "1 house → 2 homes later ✕" pill on "convert"; S5_4 a SAMPLE completion / occupancy certificate
// board; S5_5 it swaps for a blank SAMPLE rental agreement board; "local authority · advocate" card.
// [VERIFY: second unit / second kitchen / rear building in plan approval; completion / occupancy certificate — local authority; rental agreement — advocate].
import { W, GREY, pill } from './_ui.js';
import { note, chip, TEAL, RED } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), second: w('S5_1', 'second'), treat: w('S5_1', 'treat'), s2: tl.start('S5_2'), set: w('S5_2', 'setbacks'), cov: w('S5_2', 'covered'), park: w('S5_2', 'parking'), num: w('S5_2', 'number'),
    kit: w('S5_2', 'kitchen'), rear: w('S5_2', 'rear'), checked: w('S5_2', 'checked'), s3: tl.start('S5_3'), arch: w('S5_3', 'architect'), two: w('S5_3', 'two'), appr: w('S5_3', 'approved'), conv: w('S5_3', 'convert'),
    s4: tl.start('S5_4'), cert: w('S5_4', 'certificate'), conn: w('S5_4', 'connections'), s5: tl.start('S5_5'), agr: w('S5_5', 'agreement'), auth: w('S5_5', 'authority'), adv: w('S5_5', 'advocate') };
  const { famS, rentS } = R.homes;
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.hero, { s: 14.5, yaw: -0.5 })), HOLD(B.s2 - 0.2, Object.assign({}, C.hero, { s: 14.8, yaw: -0.58 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.yard, { s: 25, yaw: -0.3, pitch: 1.05, fx: 10, fy: -1.5, fz: 6.5, tx: 1200, ty: 520 })), HOLD(B.s4 - 0.3, Object.assign({}, C.yard, { s: 25.5, yaw: -0.38, pitch: 1.05, fx: 10, fy: -1.5, fz: 6.5, tx: 1200, ty: 520 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.yard, { s: 23, yaw: -0.12, pitch: 1.05, fx: 17, fy: -1.5, fz: 6, tx: 1200, ty: 540 })), HOLD(to + 0.6, Object.assign({}, C.yard, { s: 23.4, yaw: -0.2, pitch: 1.05, fx: 17, fy: -1.5, fz: 6, tx: 1200, ty: 540 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    rentS.tint(R.RENT, 0.7); famS.tint(R.FAM, 0.4); R.path.set('side', 1); R.meters.set(1 - P(t, B.cert - 0.8, B.cert - 0.4));
    R.boards.approval.set(P(t, B.s2 - 0.2, B.s2 + 0.6)); R.boards.approval.stamp(P(t, B.appr - 0.1, B.appr + 0.25));
    R.boards.cert.set(P(t, B.cert - 0.6, B.cert + 0.2) * (1 - P(t, B.agr - 0.6, B.agr - 0.2))); R.boards.agree.set(P(t, B.agr - 0.2, B.agr + 0.5));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Approvals', from + 0.4);
    const a1 = P(t, B.second - 0.4, B.second) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) note(env, a1, 'TO THE APPROVALS OFFICE', [{ s: 'a second home on the plot', size: 40, c: BRAND.orange }, { s: 'may be treated that way', size: 34, c: '#E9DED3', a: P(t, B.treat - 0.3, B.treat) }], { w: 560 });
    chip(env, 'home 1', [famS.top[0], famS.top[1], 12], BRAND.orange, a1, 24); chip(env, 'home 2', [rentS.top[0], rentS.top[1], 11], '#2F5F92', P(t, B.second, B.second + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)) * f, 24);
    const bt = R.boards.approval.top; const cf = (1 - P(t, B.s3 + 0.4, B.s3 + 0.8)) * f;
    [['setbacks', B.set, -250], ['coverage', B.cov, -85], ['parking', B.park, 85], ['number of homes', B.num, 265]].forEach(([s, t0, dx]) => { const a = P(t, t0, t0 + 0.3) * cf; if (a > 0.01) { const p = env.scr(...bt); O.tag(s, p[0] + dx, p[1] - 30, 22, '#fff', '#2F5F92', a, U.backOut(Math.min(1, a))); } });
    [['second kitchen', B.kit, -150], ['rear building', B.rear, 150]].forEach(([s, t0, dx]) => { const a = P(t, t0, t0 + 0.3) * cf; if (a > 0.01) { const p = env.scr(...bt); O.tag(s, p[0] + dx, p[1] - 92, 22, '#fff', BRAND.orange, a, U.backOut(Math.min(1, a))); } });
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    if (a2 > 0.01) note(env, a2, 'YOUR LOCAL AUTHORITY MAY LOOK AT', [{ s: 'setbacks \u00B7 coverage', size: 36, a: P(t, B.set - 0.3, B.set) }, { s: 'parking \u00B7 number of homes', size: 36, a: P(t, B.park - 0.3, B.park) },
      { s: 'it can change how the plan is checked', size: 26, f: 'Inter', c: '#E9DED3', a: P(t, B.checked - 0.5, B.checked) }], { w: 620 });
    const a3 = P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a3 > 0.01) note(env, a3, 'FROM DAY ONE', [{ s: 'tell your architect: two homes', size: 34, a: P(t, B.arch - 0.3, B.arch), tick: P(t, B.two, B.two + 0.3) }, { s: 'get it approved that way', size: 38, c: TEAL, a: P(t, B.appr - 0.3, B.appr), tick: P(t, B.appr, B.appr + 0.3) },
      { s: 'not one house, converted later', size: 32, c: '#FFD2CA', a: P(t, B.conv - 0.4, B.conv), cross: P(t, B.conv, B.conv + 0.3) }], { w: 600 });
    const ca = P(t, B.conv - 0.1, B.conv + 0.25) * (1 - P(t, B.s4 - 0.3, B.s4)) * f; if (ca > 0.01) { const p = env.scr(...bt); pill(env, '1 house \u2192 2 homes later  \u2715', p[0], p[1] - 50, ca, RED, 30); }
    const a4 = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (a4 > 0.01) note(env, a4, 'AFTER CONSTRUCTION', [{ s: 'you may need a completion', size: 34 }, { s: 'or occupancy certificate', size: 36, c: BRAND.orange, a: P(t, B.cert - 0.3, B.cert) }, { s: 'before the final connections', size: 30, c: '#E9DED3', a: P(t, B.conn - 0.3, B.conn) }], { w: 560 });
    const a5 = P(t, B.s5 - 0.1, B.s5 + 0.3) * f;
    if (a5 > 0.01) note(env, a5, 'WHEN A TENANT MOVES IN', [{ s: 'a written rental agreement', size: 36, c: BRAND.orange, a: P(t, B.agr - 0.3, B.agr), tick: P(t, B.agr, B.agr + 0.3) },
      { s: 'rules: your local authority', size: 32, a: P(t, B.auth - 0.4, B.auth) }, { s: 'agreement: an advocate', size: 32, a: P(t, B.adv - 0.4, B.adv) }, { s: '[confirm before you build or let]', size: 20, f: 'Inter', c: GREY, a: P(t, B.adv, B.adv + 0.4) }], { w: 560 });
  }
  return { from, to, keys, update, draw, words: ['second', 'setbacks', 'parking', 'homes', 'kitchen', 'rear', 'two', 'approved', 'convert', 'certificate', 'agreement', 'authority', 'advocate'] };
};
