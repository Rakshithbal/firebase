// Y66 chapter 3 — Heat (S3_1–S3_4). A hot pan sits on the lit hob at the back; on S3_1 it lifts and arcs onto the granite sample, a glow and heat rings
// fade with no mark ("generally handles heat well"); on "quartz" it moves to the quartz sample, lifts again on "marked" and a pale ring shows with a red rim
// (S3_2); a teal trivet slides under it and the pan settles on the trivet (S3_3); a second trivet lands on the granite on "granite" (S3_4).
// [VERIFY: granite's general heat tolerance; heat marks / discolouration on quartz from very hot vessels; trivet advice — supplier]
import { W, chip, note, TEAL, RED } from './_ui.js';
import { arc } from '../../kit/counter66.js';
export default (env) => {
  const { U, tl, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, T = C.tools;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { heat: w('S3_1', 'heat'), gra: w('S3_1', 'granite'), well: w('S3_1', 'well'), s2: tl.start('S3_2'), qua: w('S3_2', 'quartz'), resin: w('S3_2', 'resin'), marked: w('S3_2', 'marked'),
    disc: w('S3_2', 'discoloured'), flame: w('S3_2', 'flame'), s3: tl.start('S3_3'), trivet: w('S3_3', 'trivet'), stove: w('S3_3', 'stove'), cooker: w('S3_3', 'cooker'), s4: tl.start('S3_4'), habit: w('S3_4', 'habit'), gra2: w('S3_4', 'granite') };
  const STOVE = [12.6, 33.25, C.at.TOPZ + 0.5], onS = (i, lift = 0) => { const m = S[i].markAt; return [m[0], m[1], m[2] + 0.02 + lift]; };
  const tA = B.heat - 0.2, tB = B.gra + 0.3, tC = B.qua - 0.5, tD = B.qua + 0.5;   // stove → granite, granite → quartz
  const panAt = (t) => { if (t < tA) return STOVE; if (t < tB) return arc(STOVE, onS(0), P(t, tA, tB), 7);
    if (t < tC) return onS(0); if (t < tD) return arc(onS(0), onS(1), P(t, tC, tD), 3.5);
    const lift = 1.6 * P(t, B.marked, B.marked + 0.5) * (1 - P(t, B.trivet + 0.4, B.trivet + 1.0)) + 0.36 * P(t, B.trivet + 0.4, B.trivet + 1.0); return onS(1, lift); };
  const keys = [HOLD(from + 0.4, cam(K.counter, { s: 30, yaw: -0.3, fy: 31, fz: 2 })), HOLD(B.gra - 0.5, cam(K.samples, { s: 40, yaw: -0.24, fy: 11, fz: 1.5 })),
    HOLD(B.s2 + 0.3, cam(K.qua, { s: 76, yaw: 0.12, pitch: 1.04, fy: C.at.SYC + 1.0, fz: 1.2 })), HOLD(B.s3 + 0.1, cam(K.qua, { s: 66, yaw: 0.26, pitch: 1.0, fy: C.at.SYC + 1.0, fz: 1.2 })),
    HOLD(B.s4 - 0.2, cam(K.samples, { s: 46, yaw: -0.14, pitch: 1.04, fz: 1.0 })), HOLD(to + 0.4, cam(K.samples, { s: 46, yaw: -0.22, pitch: 1.04, fz: 1.0 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.counter.set({ flame: 1 - P(t, tA, tA + 0.6), t });
    const hotG = U.win(t, tB - 0.1, B.well + 0.6, 0.5);
    S[0].set({ show: 1, hot: hotG, tag: 1 });
    S[1].set({ show: 1, hot: U.win(t, tD - 0.1, B.marked + 0.5, 0.4), mark: P(t, B.marked, B.marked + 0.5), markRim: P(t, B.marked + 0.2, B.marked + 0.6) * (1 - P(t, B.trivet - 0.2, B.trivet + 0.3)) });
    const at = panAt(t), hot = 1 - 0.6 * P(t, B.s3, B.s4);
    T.pan({ show: 1, at, hot, heat: hot * (t < tA ? 1 : U.win(t, tA, B.marked, 0.6)), t });
    T.trivet(0, { show: P(t, B.trivet - 0.1, B.trivet + 0.4), at: onS(1, 0.0) });
    T.trivet(1, { show: P(t, B.gra2 - 0.2, B.gra2 + 0.3), at: onS(0, 0.0) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Heat', from + 0.4);
    chip(env, 'granite · generally handles heat well', onS(0, 1.2), P(t, B.well - 0.2, B.well + 0.2) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.1)), TEAL, 70, 24);
    note(env, P(t, B.resin - 0.4, B.resin) * (1 - P(t, B.s3 - 0.3, B.s3)), 'QUARTZ · THE RESIN', [['can be marked by a very hot vessel', RED, P(t, B.marked - 0.3, B.marked)], ['placed straight from the flame', INK, P(t, B.flame - 0.5, B.flame - 0.1)]], { w: 700 });
    chip(env, 'heat mark', [S[1].markAt[0], S[1].markAt[1] - 1.6, S[1].markAt[2]], P(t, B.marked + 0.5, B.marked + 0.8) * (1 - P(t, B.trivet - 0.3, B.trivet)), RED, -60, 24);
    note(env, P(t, B.trivet - 0.5, B.trivet - 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WITH QUARTZ', [['a stand or trivet near the stove', TEAL], ['no hot cooker left on the counter', INK, P(t, B.cooker - 0.5, B.cooker - 0.1)]], { w: 700 });
    note(env, P(t, B.habit - 0.4, B.habit) * f, 'HONESTLY', [['a good habit on granite too', TEAL]], { w: 560 });
  }
  return { from, to, keys, update, draw, words: ['heat', 'granite', 'well', 'quartz', 'resin', 'marked', 'discoloured', 'hot', 'trivet', 'stove', 'cooker', 'habit'] };
};
