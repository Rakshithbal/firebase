// Y16 chapter 5 — Approvals (S5_1–S5_5). A 3D "SAMPLE PLAN · NOT A REAL APPROVAL" board rises in the front yard; six chips pop on their words
// (floors · setbacks · coverage · height · parking · number of homes) with no values; "1 house → 3 homes" convert arrow flashes red ✕, then a teal
// "approved as 3 homes" stamp; a SAMPLE completion / occupancy certificate board rises; teal "Check with your local authority".
// [VERIFY: how multi-unit residential plans are treated; completion / occupancy certificate before connections — local authority].
import { W, pill, cross, GREY } from './_ui.js';
import { note, TEAL, RED } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { plan: w('S5_1', 'plan'), s2: tl.start('S5_2'), floors: w('S5_2', 'floors'), setb: w('S5_2', 'setbacks'), cov: w('S5_2', 'coverage'), hgt: w('S5_2', 'height'), park: w('S5_2', 'parking'), homes: w('S5_2', 'homes'),
    diff: w('S5_2', 'differently'), s3: tl.start('S5_3'), sep: w('S5_3', 'separate'), way: w('S5_3', 'way'), conv: w('S5_3', 'convert'), s4: tl.start('S5_4'), cert: w('S5_4', 'certificate'), conn: w('S5_4', 'connections'),
    s5: tl.start('S5_5'), differ: w('S5_5', 'differ'), auth: w('S5_5', 'authority') };
  const C = R.cams;
  const planCam = Object.assign({}, C.yard, { s: 29, yaw: -0.22, pitch: 0.78, fx: 8.8, fy: 3.8, fz: 6.6, tx: 1260, ty: 560 });
  const certCam = Object.assign({}, C.yard, { s: 30, yaw: -0.4, pitch: 0.78, fx: 19.2, fy: 4.2, fz: 6, tx: 1260, ty: 560 });
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 12, yaw: -0.4 })), HOLD(B.plan - 0.4, Object.assign({}, C.wide, { s: 12.4, yaw: -0.36 })), HOLD(B.plan + 0.9, planCam),
    HOLD(B.s3 - 0.2, Object.assign({}, planCam, { s: 30, yaw: -0.33 })), HOLD(B.s3 + 1.0, Object.assign({}, planCam, { s: 12.5, yaw: -0.45, fz: 9, fy: 12 })),
    HOLD(B.s4 - 0.2, Object.assign({}, planCam, { s: 12.8, yaw: -0.5, fz: 9, fy: 12 })), HOLD(B.s4 + 1.0, certCam), HOLD(B.s5 - 0.2, Object.assign({}, certCam, { s: 31, yaw: -0.6 })),
    HOLD(B.s5 + 1.0, Object.assign({}, C.hero, { s: 11.5, yaw: -0.5, tx: 1230 })), HOLD(to + 0.6, Object.assign({}, C.hero, { s: 11.8, yaw: -0.58, tx: 1230 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    R.boards.plan.set(P(t, B.plan - 0.8, B.plan + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4 + 0.2))); R.boards.cert.set(P(t, B.cert - 0.8, B.cert + 0.3) * (1 - P(t, B.s5 + 0.4, B.s5 + 1.0)));
    const homes = P(t, B.way - 0.4, B.way + 0.4) * (1 - P(t, to - 0.8, to)); [0, 1, 2].forEach((k) => R.floors[k].tint(R.FLOOR_COL[k], homes));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Approvals', from + 0.4);
    const a1 = P(t, B.plan - 0.4, B.plan) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) note(env, a1, 'A RENTAL BUILDING', [{ s: 'still needs an approved plan', size: 36 }, { s: 'before work starts', size: 38, c: BRAND.orange }], { w: 560 });
    // six chips around the plan board (no values)
    const ca = P(t, B.s2, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    if (ca > 0.01) { const c = env.scr(...R.boards.plan.top); const CH = [['floors', B.floors], ['setbacks', B.setb], ['coverage', B.cov], ['height', B.hgt], ['parking', B.park], ['number of homes', B.homes]];
      CH.forEach(([s, t0], i) => { const k = P(t, t0 - 0.1, t0 + 0.25) * ca; const x = c[0] - 330 + (i % 3) * 330, y = c[1] - 150 + Math.floor(i / 3) * 62; O.tag(s, x, y, 24, '#fff', i === 5 ? BRAND.orange : '#2F5F92', k, U.backOut(Math.min(1, k))); });
      note(env, ca * P(t, B.diff - 0.5, B.diff - 0.1), 'SEVERAL HOMES', [{ s: 'may be treated differently', size: 36 }, { s: 'from a single house', size: 36, c: BRAND.orange }], { w: 540 }); }
    // S5_3: approved as separate homes, not converted later
    const a3 = P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a3 > 0.01) { note(env, a3, 'TELL YOUR ARCHITECT', [{ s: 'each floor is a separate home', size: 34, tick: P(t, B.sep, B.sep + 0.3) }, { s: 'get it approved that way', size: 36, c: BRAND.orange, a: P(t, B.way - 0.3, B.way), tick: P(t, B.way, B.way + 0.3) },
        { s: 'don\u2019t convert it later', size: 34, c: '#FFD2CA', a: P(t, B.conv - 0.4, B.conv), cross: P(t, B.conv, B.conv + 0.35) }], { w: 600 });
      const ka = P(t, B.conv - 0.4, B.conv) * a3; if (ka > 0.01) { ctx.save(); ctx.globalAlpha *= ka; env.card(1180, 210, 600, 110, 1); O.text('1 house', 1290, 266, 40, INK, 700, 'center', 1, 'Cormorant');
          ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1390, 266); ctx.lineTo(1520, 266); ctx.lineTo(1500, 252); ctx.moveTo(1520, 266); ctx.lineTo(1500, 280); ctx.stroke();
          O.text('3 homes', 1640, 266, 40, INK, 700, 'center', 1, 'Cormorant'); cross(ctx, 1455, 236, P(t, B.conv, B.conv + 0.35), RED, 1.2); ctx.restore(); }
      const st = P(t, B.way, B.way + 0.25) * a3; if (st > 0.01) { const p = env.scr(13, 8, R.zb(2) + 13); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-0.08); const sc = U.lerp(1.4, 1, U.easeOut(P(t, B.way, B.way + 0.3))); ctx.scale(sc, sc);
          ctx.globalAlpha *= st; ctx.strokeStyle = TEAL; ctx.lineWidth = 6; ctx.fillStyle = 'rgba(11,29,53,0.85)'; ctx.beginPath(); ctx.roundRect(-210, -44, 420, 88, 14); ctx.fill(); ctx.stroke();
          O.text('APPROVED AS 3 HOMES', 0, 2, 30, TEAL, 800, 'center', 1, 'Inter', 3); ctx.restore(); } }
    const a4 = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (a4 > 0.01) note(env, a4, 'AFTER CONSTRUCTION', [{ s: 'you may also need a', size: 36 }, { s: 'completion or occupancy', size: 36, c: BRAND.orange, a: P(t, B.cert - 0.6, B.cert - 0.2) }, { s: 'certificate', size: 36, c: BRAND.orange, a: P(t, B.cert - 0.3, B.cert) },
      { s: 'before the final connections', size: 30, c: '#E9DED3', a: P(t, B.conn - 0.4, B.conn) }], { w: 560 });
    const a5 = P(t, B.s5 - 0.1, B.s5 + 0.3) * f;
    if (a5 > 0.01) note(env, a5, 'RULES DIFFER', [{ s: 'between towns', size: 38 }, { s: 'and change over time', size: 38, c: BRAND.orange }], { w: 520 });
    pill(env, '\u2713  Check with your local authority', 960, 860, P(t, B.auth - 0.4, B.auth) * f, TEAL, 40);
  }
  return { from, to, keys, update, draw, words: ['plan', 'setbacks', 'homes', 'separate', 'convert', 'certificate', 'authority'] };
};
