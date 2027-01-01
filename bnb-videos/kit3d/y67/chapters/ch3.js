// Y67 chapter 3 — Conduits and openings (S3_1–S3_6). Orange conduits light up on the mesh one by one, each meeting a ceiling box; pipe sleeves and the
// dashed stair opening glow. S3_3 one point is missing (red chip). S3_4 the plan board with orange dots (one blinks red); back on the slab the missing
// conduit slides into place (teal) and the dot turns teal. S3_5 a ghost wave of concrete passes and one conduit floats up (red); teal ties snap on.
// S3_6 a bar near a sleeve shows a red cut mark; the cut is undone: "stop, and ask your engineer".
// [VERIFY: conduits and sleeves laid and tied before the pour; not cutting bars for pipes — engineer / electrician]
import { W, chip, note, site, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, ZS = S.ZS;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), inside: w('S3_1', 'inside'), before: w('S3_1', 'before'), s2: tl.start('S3_2'), conduits: w('S3_2', 'conduits'), fans: w('S3_2', 'fans'), lights: w('S3_2', 'lights'),
    sleeves: w('S3_2', 'sleeves'), openings: w('S3_2', 'openings'), stair: w('S3_2', 'staircase'), s3: tl.start('S3_3'), miss: w('S3_3', 'miss'), breaking: w('S3_3', 'breaking'), wire: w('S3_3', 'wire'),
    s4: tl.start('S3_4'), mark: w('S3_4', 'mark'), plan: w('S3_4', 'plan'), room: w('S3_4', 'room'), check: w('S3_4', 'check'), slab: w('S3_4', 'slab'),
    s5: tl.start('S3_5'), tied: w('S3_5', 'tied'), float: w('S3_5', 'float'), flows: w('S3_5', 'flows'), s6: tl.start('S3_6'), clash: w('S3_6', 'clashes'), cut: w('S3_6', 'cut'), stop: w('S3_6', 'stop'), eng: w('S3_6', 'engineer') };
  const yardPlan = { s: 95, yaw: 0.12, pitch: 1.36, tx: 1240, ty: 540, fx: 8.6, fy: 2.0, fz: 7.4 };
  const missCam = Object.assign({}, K.meshc, { s: 44, fx: 11.5, fy: 28.5, yaw: -0.2, pitch: 0.95 });
  const keys = [HOLD(from + 0.6, Object.assign({}, K.top, { s: 23, yaw: -0.5 })), HOLD(B.s2 + 0.3, Object.assign({}, K.top, { s: 27, yaw: -0.2, fy: 20 })),
    HOLD(B.sleeves - 0.2, Object.assign({}, K.top, { s: 30, yaw: 0.1, fx: 18, fy: 23 })), HOLD(B.s3 + 0.2, missCam), HOLD(B.s4 + 0.4, yardPlan), HOLD(B.check - 0.4, Object.assign({}, yardPlan, { yaw: 0.02 })),
    HOLD(B.check + 0.8, Object.assign({}, missCam, { yaw: 0.05 })), HOLD(B.s5 + 0.3, Object.assign({}, K.meshc, { s: 50, fx: 11.5, fy: 20, yaw: -0.35, pitch: 1.0 })),
    HOLD(B.s6 + 0.3, Object.assign({}, K.meshc, { s: 72, fx: 24, fy: 14.3, fz: ZS + 0.3, yaw: -0.35, pitch: 1.0 })), HOLD(to + 0.6, Object.assign({}, K.meshc, { s: 66, fx: 24, fy: 14.3, fz: ZS + 0.3, yaw: -0.1, pitch: 1.0 }))];
  const inWin = (t) => t >= from && t < to;
  const blink = (t) => ((t * 2.5) % 1 < 0.6 ? 1 : 0);
  function update(t) {
    if (!inWin(t)) return;
    const n = 4 * P(t, B.conduits - 0.3, B.lights + 0.9), add = P(t, B.check - 0.1, B.check + 0.8);
    const waveU = P(t, B.s5 - 0.2, B.float + 0.6), fl = P(t, B.tied - 0.2, B.tied + 0.5) * (1 - P(t, B.flows - 0.2, B.flows + 0.4)), ties = P(t, B.flows - 0.2, B.flows + 0.5);
    site(env, { n, missing: add, tone: add > 0.01 && t < B.s5 ? 'teal' : null, float: fl, ties, planks: 1, sleeves: P(t, B.sleeves - 0.5, B.sleeves), sleeveGlow: P(t, B.sleeves - 0.2, B.sleeves + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)),
      opening: 1, openGlow: P(t, B.openings - 0.2, B.openings + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) });
    S.wave.set(Math.sin(Math.PI * waveU), U.lerp(3, 27, waveU));
    S.plan.set(P(t, B.s4 - 0.6, B.s4) * (1 - P(t, B.s5 - 0.6, B.s5)));
    const miss = t < B.plan ? 0 : t < B.check ? blink(t) : 2; S.plan.redraw('p' + miss, 4, miss);
    S.cut.set(P(t, B.cut - 0.2, B.cut + 0.2) * (1 - P(t, B.stop - 0.2, B.stop + 0.3)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(3, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 3, 'Conduits and openings', from + 0.4);
    note(env, P(t, B.inside - 0.4, B.inside) * (1 - P(t, B.s3 - 0.3, B.s3)), 'EVERYTHING THAT GOES INSIDE', [['before the concrete', BRAND.orange, P(t, B.before - 0.3, B.before)]], { w: 620 });
    chip(env, 'fans \u00B7 lights', S.conduits.box[0], P(t, B.fans, B.fans + 0.3) * (1 - P(t, B.sleeves - 0.4, B.sleeves - 0.1)), BRAND.orange, 40, 24);
    chip(env, 'pipe sleeve', S.sleeves.at[1], P(t, B.sleeves + 0.2, B.sleeves + 0.5) * (1 - P(t, B.openings - 0.4, B.openings - 0.1)), BRAND.orange, 40, 24);
    chip(env, 'stair opening', S.opening.at, P(t, B.openings + 0.2, B.openings + 0.5) * (1 - P(t, B.s3 - 0.4, B.s3 - 0.1)), BRAND.orange, 40, 24);
    note(env, P(t, B.miss - 0.3, B.miss + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'MISS ONE', [['breaking concrete later', '#FFD2CA', P(t, B.breaking - 0.3, B.breaking)], ['or a wire across the ceiling', '#FFD2CA', P(t, B.wire - 0.3, B.wire)]], { kc: '#FF8A7A', w: 600 });
    chip(env, 'missing point', S.conduits.box[4], P(t, B.miss + 0.2, B.miss + 0.5) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.2)), RED, 40, 24);
    note(env, P(t, B.mark - 0.4, B.mark) * (1 - P(t, B.s5 - 0.3, B.s5)), 'DECIDE BEFORE THE POUR', [['every point on the plan, room by room', INK, P(t, B.plan - 0.3, B.plan)], ['check the slab against it', TEAL, P(t, B.check - 0.3, B.check)]], { w: 680 });
    chip(env, '\u2713 in place', S.conduits.box[4], P(t, B.check + 1.0, B.check + 1.3) * (1 - P(t, B.s5 - 0.4, B.s5 - 0.1)), TEAL, 40, 24);
    note(env, P(t, B.s5 - 0.2, B.s5 + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)), 'TIE THEM DOWN', [['so they don\u2019t float up', INK, P(t, B.float - 0.3, B.float)], ['or shift when the concrete flows', INK, P(t, B.flows - 0.3, B.flows)]], { w: 620 });
    chip(env, 'floating up', S.conduits.float, P(t, B.tied + 0.2, B.tied + 0.5) * (1 - P(t, B.flows - 0.3, B.flows)), RED, 20, 24);
    chip(env, '\u2713 tied', S.conduits.float, P(t, B.flows + 0.4, B.flows + 0.7) * (1 - P(t, B.s6 - 0.4, B.s6 - 0.1)), TEAL, 20, 24);
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * f, 'A PIPE CLASHES WITH THE STEEL?', [['don\u2019t cut the bars to make room', '#FFD2CA', P(t, B.cut - 0.3, B.cut)], ['stop, and ask your engineer', TEAL, P(t, B.stop - 0.3, B.stop)]], { w: 660 });
    chip(env, 'cut', S.cut.at, P(t, B.cut + 0.1, B.cut + 0.4) * (1 - P(t, B.stop - 0.2, B.stop + 0.2)), RED, 40, 24);
  }
  return { from, to, keys, update, draw, words: ['conduits', 'fans', 'lights', 'sleeves', 'openings', 'miss', 'breaking', 'wire', 'plan', 'check', 'tied', 'float', 'cut', 'stop', 'engineer'] };
};
