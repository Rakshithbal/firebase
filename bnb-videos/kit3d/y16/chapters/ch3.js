// Y16 chapter 3 — Structure (S3_1–S3_6). The building goes translucent; the orange column grid grows from the footing pads to the roof; a SAMPLE
// "soil check" board + a soil core rise in the front yard; "footings · columns · beams" chips; one second-floor column jogs sideways in red, then
// snaps back into line in teal; roof tanks + solar panels drop in with "tell your engineer now"; teal "Confirm with your engineer".
// [VERIFY: soil test and structural design for G+2 on a 30x40 plot — engineer]. No sizes, no steel or concrete numbers.
import { W, pill, GREY } from './_ui.js';
import { note, TEAL, RED } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { load: w('S3_1', 'load'), col: w('S3_1', 'column'), foot: w('S3_1', 'footing'), site: w('S3_1', 'site'), s2: tl.start('S3_2'), eng: w('S3_2', 'engineer'), soil: w('S3_2', 'soil'),
    s3: tl.start('S3_3'), ft: w('S3_3', 'footings'), cl: w('S3_3', 'columns'), bm: w('S3_3', 'beams'), full: w('S3_3', 'full'), day: w('S3_3', 'day'), only: w('S3_3', 'only'),
    s4: tl.start('S3_4'), grid: w('S3_4', 'grid'), roof: w('S3_4', 'roof'), same: w('S3_4', 'same'), s5: tl.start('S3_5'), shifts: w('S3_5', 'shifts'), bigger: w('S3_5', 'bigger'), costly: w('S3_5', 'costly'),
    s6: tl.start('S3_6'), tanks: w('S3_6', 'tanks'), solar: w('S3_6', 'solar'), now: w('S3_6', 'now'), conf: w('S3_6', 'confirm') };
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.struct, { s: 11.5 })), HOLD(B.s2 - 0.3, Object.assign({}, C.struct, { s: 11.8, yaw: -0.5 })), HOLD(B.s2 + 1.0, C.yard),
    HOLD(B.s3 - 0.1, Object.assign({}, C.yard, { s: 17.5, yaw: -0.3 })), HOLD(B.s3 + 1.2, Object.assign({}, C.struct, { s: 11.5, yaw: -0.25 })), HOLD(B.s5 - 0.4, Object.assign({}, C.struct, { s: 11.8, yaw: -0.4 })),
    HOLD(B.s5 + 0.8, Object.assign({}, C.struct, { s: 17, yaw: -0.45, pitch: 0.8, fx: 13, fy: 20, fz: 25, tx: 1150 })), HOLD(B.s6 - 0.2, Object.assign({}, C.struct, { s: 17.5, yaw: -0.5, pitch: 0.8, fx: 13, fy: 20, fz: 25, tx: 1150 })),
    HOLD(B.s6 + 1.0, C.roof), HOLD(to + 0.6, Object.assign({}, C.roof, { s: 21, yaw: -0.65 }))];
  const inWin = (t) => t >= from && t < to;
  const jog = (t) => P(t, B.shifts - 0.3, B.shifts + 0.4) * (1 - P(t, B.costly + 0.1, B.costly + 0.7));
  function update(t) {
    if (!inWin(t)) return;
    R.ghost.set(P(t, from + 0.4, B.col) * (1 - P(t, B.s6 + 0.2, B.s6 + 1.0) * 0.6));
    R.cols.set(P(t, B.col - 0.4, B.foot + 2.6)); R.boards.soil.set(P(t, B.soil - 0.8, B.soil + 0.2) * (1 - P(t, B.s4 + 0.2, B.s4 + 0.8))); R.core.set(P(t, B.soil - 0.5, B.soil + 0.4) * (1 - P(t, B.s4 + 0.2, B.s4 + 0.8)));
    const j = jog(t); R.cols.jog(j, RED); if (t > B.costly + 0.1 && t < B.s6 + 1) R.cols.jogFix(1);
    R.roof.tanks.set(P(t, B.tanks - 0.4, B.tanks + 0.5)); R.roof.solar.set(P(t, B.solar - 0.4, B.solar + 0.5));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Structure', from + 0.4);
    const a1 = P(t, B.load - 0.4, B.load) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) note(env, a1, 'THREE FLOORS = MORE LOAD', [{ s: 'on every column', size: 38, a: P(t, B.col - 0.3, B.col) }, { s: 'and every footing', size: 38, a: P(t, B.foot - 0.3, B.foot), c: BRAND.orange },
      { s: 'not decided on site', size: 34, c: '#FFD2CA', cross: P(t, B.site, B.site + 0.35), a: P(t, B.site - 0.3, B.site) }], { w: 540 });
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    if (a2 > 0.01) note(env, a2, 'ASK A QUALIFIED ENGINEER', [{ s: 'a proper structural', size: 38 }, { s: 'design for G+2', size: 38, c: BRAND.orange }, { s: 'based on a soil check', size: 34, a: P(t, B.soil - 0.3, B.soil), tick: P(t, B.soil, B.soil + 0.3) }], { w: 540 });
    const a3 = P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a3 > 0.01) { note(env, a3, 'DESIGN FOR THE FULL HEIGHT', [{ s: 'from day one', size: 40, c: BRAND.orange, a: P(t, B.day - 0.4, B.day) }, { s: 'even if you build', size: 34, a: P(t, B.only - 0.4, B.only) }, { s: 'only the ground floor now', size: 34, a: P(t, B.only - 0.2, B.only + 0.2) }], { w: 560 });
      [['footings', B.ft, [1.75, 8.25, 0.8]], ['columns', B.cl, [23.55, 8.25, 12]], ['beams', B.bm, [12.6, 8.25, R.zb(1) - 1.2]]].forEach(([s, t0, pt]) => { const k = P(t, t0 - 0.1, t0 + 0.25) * a3; if (k > 0) { const p = env.scr(...pt); O.tag(s, p[0], p[1] - 24, 24, '#fff', BRAND.orange, k, U.backOut(k)); } }); }
    const a4 = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (a4 > 0.01) note(env, a4, 'A SIMPLE COLUMN GRID', [{ s: 'lined up from the', size: 38 }, { s: 'foundation to the roof', size: 38, c: BRAND.orange, a: P(t, B.roof - 0.4, B.roof) }, { s: 'rooms planned around it', size: 34, a: P(t, B.same - 0.3, B.same), tick: P(t, B.same, B.same + 0.3) }], { w: 560 });
    const a5 = P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f;
    if (a5 > 0.01) note(env, a5, 'A COLUMN THAT SHIFTS', [{ s: 'between floors', size: 38 }, { s: 'for a bigger room', size: 34, a: P(t, B.bigger - 0.3, B.bigger) }, { s: 'is a costly problem', size: 38, c: '#FFD2CA', cross: P(t, B.costly, B.costly + 0.35), a: P(t, B.costly - 0.3, B.costly) }], { w: 540 });
    const j = jog(t); const jp = env.scr(R.cols.jogPt[0] + 3.4 * U.easeInOut(j), R.cols.jogPt[1], R.cols.jogPt[2] + 5.5);
    const ja = P(t, B.shifts - 0.1, B.shifts + 0.3) * (1 - P(t, B.costly + 0.1, B.costly + 0.5)) * f; if (ja > 0) O.tag('shifted \u2715', jp[0], jp[1], 24, '#fff', RED, ja, U.backOut(ja));
    const fa = P(t, B.costly + 0.5, B.costly + 0.9) * (1 - P(t, B.s6 - 0.2, B.s6 + 0.2)) * f; if (fa > 0) O.tag('in line \u2713', jp[0], jp[1], 24, '#fff', '#1E9C8C', fa, U.backOut(fa));
    const a6 = P(t, B.s6 - 0.1, B.s6 + 0.3) * f;
    if (a6 > 0.01) note(env, a6, 'WATER TANKS \u00B7 SOLAR PANELS', [{ s: 'going on the roof?', size: 38 }, { s: 'tell your engineer now', size: 38, c: BRAND.orange, a: P(t, B.now - 0.4, B.now) }], { w: 540 });
    [['tanks', B.tanks, R.roof.tanks.pos[1]], ['solar panels', B.solar, R.roof.solar.pos]].forEach(([s, t0, pt]) => { const k = P(t, t0 + 0.2, t0 + 0.5) * f; if (k > 0) { const p = env.scr(...pt); O.tag(s, p[0], p[1] - 20, 22, '#fff', '#2F5F92', k, U.backOut(k)); } });
    pill(env, '\u2713  Confirm every structural decision with your engineer', 960, 860, P(t, B.conf - 0.4, B.conf) * f, TEAL, 36);
  }
  return { from, to, keys, update, draw, words: ['column', 'footing', 'soil', 'grid', 'shifts', 'costly', 'engineer'] };
};
