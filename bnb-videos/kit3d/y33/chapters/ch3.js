// Y33 chapter 3 — Slope (S3_1–S3_7). Bare screed on both floors. "keep water out while it drains away"; the terrace tilts the wrong way (red arrow),
// a puddle grows in the low corner ("puddles") and drips fall in the room below ("weak spot"); the bathroom floor tilts towards the door, a red arrow
// slides under the door frame; "mark the slope and drain points": both floors re-level in teal with arrows to the outlet and the trap; a jug pours on
// the bathroom screed and the water runs to the trap (orange idea: "test with water before tiles"); "fix it now, while it's only screed".
// [VERIFY: slope direction and drain points (no figures); checking the fall with water before tiling — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => { const k = Object.assign({}, b, o); k.s *= b.z || 1; delete k.z; return k; };
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { slope: w('S3_1', 'slope'), s2: tl.start('S3_2'), forever: w('S3_2', 'forever'), drains: w('S3_2', 'drains'), s3: tl.start('S3_3'), flat: w('S3_3', 'flat'), wrong: w('S3_3', 'wrong'), puddles: w('S3_3', 'puddles'), weak: w('S3_3', 'weak'),
    s4: tl.start('S3_4'), away: w('S3_4', 'away'), door: w('S3_4', 'door'), frame: w('S3_4', 'frame'), next: w('S3_4', 'next'), s5: tl.start('S3_5'), mark: w('S3_5', 'mark'), drainP: w('S3_5', 'drain'), screed: w('S3_5', 'screed'),
    s6: tl.start('S3_6'), pour: w('S3_6', 'pour'), runs: w('S3_6', 'runs'), s7: tl.start('S3_7'), still: w('S3_7', 'still'), fix: w('S3_7', 'fix'), only: w('S3_7', 'only') };
  const keys = [HOLD(from + 0.6, cam(K.top, { s: 24, yaw: 0.1 })), HOLD(B.s3 - 0.1, cam(K.terrace, { s: 38, yaw: -0.35 })), HOLD(B.weak - 0.5, cam(K.room, { s: 30, yaw: -0.2 })),
    HOLD(B.s4 + 0.2, cam(K.bath, { s: 40, yaw: 0.25 })), HOLD(B.s5 + 0.2, cam(K.top, { s: 26, yaw: -0.2 })), HOLD(B.s6 + 0.2, cam(K.bath, { s: 46, yaw: 0.0, fy: 23.5 })),
    HOLD(B.s7 + 0.3, cam(K.bath, { s: 42, yaw: 0.2, fy: 23 })), HOLD(to + 0.5, cam(K.top, { s: 25, yaw: 0.05 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const lv = P(t, B.mark - 0.3, B.mark + 0.7);   // re-level (teal fix)
    const tw = P(t, B.wrong - 0.4, B.wrong + 0.5) * (1 - lv), bw = P(t, B.away - 0.4, B.away + 0.5) * (1 - lv);
    C.TF.tilt(-0.035 * tw + 0.03 * lv, -0.035 * tw + 0.03 * lv); C.BF.tilt(-0.04 * bw + 0.03 * lv, 0);
    C.arrows.tWrong.set(P(t, B.wrong - 0.1, B.wrong + 0.6) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3))); C.puddles.set(P(t, B.puddles - 0.4, B.puddles + 1.0) * (1 - lv), P(t, B.door - 0.6, B.door + 0.6) * (1 - lv));
    const dr = P(t, B.weak - 0.4, B.weak + 0.2) * (1 - P(t, B.s4 + 1.0, B.s4 + 1.6)); C.below.set(dr, 0, dr, 0, t);
    C.arrows.bWrong.set(P(t, B.door - 0.5, B.frame + 0.2) * (1 - lv));
    C.arrows.tFix.set(P(t, B.drainP - 0.3, B.drainP + 0.4) * (1 - P(t, B.s6 - 0.3, B.s6))); C.arrows.tFix2.set(P(t, B.drainP - 0.1, B.drainP + 0.6) * (1 - P(t, B.s6 - 0.3, B.s6)));
    C.arrows.outlet.set(P(t, B.drainP, B.drainP + 0.6) * f);
    C.arrows.bFix.set(Math.max(P(t, B.drainP - 0.3, B.drainP + 0.4) * (1 - P(t, B.s6 - 0.3, B.s6)), P(t, B.runs - 0.2, B.runs + 0.6) * f));
    C.arrows.bFix2.set(P(t, B.drainP - 0.1, B.drainP + 0.6) * (1 - P(t, B.s6 - 0.3, B.s6)));
    C.jugBath.set(P(t, B.s6 - 0.2, B.s6 + 0.4) * f, P(t, B.pour - 0.3, B.pour + 0.3), P(t, B.pour, B.pour + 0.3) * (1 - P(t, B.runs + 1.2, B.runs + 1.6)));
    env.counter(3, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Getting the slope wrong', from + 0.4);
    note(env, P(t, B.forever - 0.5, B.forever - 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'ITS JOB', [['keep water out', INK], ['while the water drains away', TEAL, P(t, B.drains - 0.4, B.drains)]]);
    chip(env, 'slopes the wrong way', C.arrows.tWrong.b, P(t, B.wrong, B.wrong + 0.3) * (1 - P(t, B.weak - 0.6, B.weak - 0.3)), RED, 50, 24);
    chip(env, 'standing water', C.puddles.T, P(t, B.puddles, B.puddles + 0.3) * (1 - P(t, B.weak - 0.6, B.weak - 0.3)), RED, -40, 24, 60);
    note(env, P(t, B.weak - 0.4, B.weak) * (1 - P(t, B.s4 - 0.3, B.s4)), 'STANDING WATER', [['finds every weak spot', RED]]);
    chip(env, 'away from the trap', C.openings.trap, P(t, B.away - 0.1, B.away + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, 40, 24);
    chip(env, 'under the door frame', [18.4, 29.4, 11.2], P(t, B.frame - 0.2, B.frame + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, 30, 24);
    const a5 = P(t, B.mark - 0.4, B.mark) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a5, 'BEFORE THE SCREED GOES DOWN', [['mark the slope and drain points', TEAL]], { sub: '[ask your engineer]' });
    chip(env, 'to the outlet', C.outlet, P(t, B.drainP, B.drainP + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 30, 24); chip(env, 'to the trap', C.openings.trap, P(t, B.drainP, B.drainP + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 40, 24);
    const a6 = P(t, B.pour - 0.5, B.pour - 0.1) * (1 - P(t, B.s7 - 0.3, B.s7));
    note(env, a6, 'BEFORE TILING', [['test with water before tiles', BRAND.orange], ['watch where it runs', INK, P(t, B.runs - 0.4, B.runs)]]);
    chip(env, 'runs to the drain', C.openings.trap, P(t, B.runs + 0.2, B.runs + 0.6) * (1 - P(t, B.s7 - 0.3, B.s7)), TEAL, 40, 24);
    note(env, P(t, B.still - 0.5, B.still - 0.1) * f, 'STANDS STILL OR RUNS AWAY?', [["fix it now, while it's only screed", TEAL, P(t, B.fix - 0.4, B.fix)]]);
  }
  return { from, to, keys, update, draw, words: ['slope', 'drains', 'wrong', 'puddles', 'weak', 'door', 'frame', 'mark', 'drain', 'pour', 'runs', 'fix', 'screed'] };
};
