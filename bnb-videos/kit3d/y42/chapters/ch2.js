// Y42 chapter 2 — Contingency (S2_1–S2_6). The glass jar stands empty (red rim) beside the money stack; four surprise cards drop in front of the
// rising house on their words (deeper foundation · prices rise · rain stops work · pipe moved); the stack drains and the house stalls in red.
// S2_4 rewind: the jar fills teal before work starts, blank tag "[margin: ask your engineer]", orange glow "kept aside, not spent";
// S2_6 the house rises again while a little flows from the jar to the house with each surprise; the jar shrinks but still holds some.
// [VERIFY: typical causes of cost surprises; how a contingency margin is decided — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), aside: w('S2_1', 'aside'), s2: tl.start('S2_2'), soil: w('S2_2', 'soil'), prices: w('S2_2', 'prices'), rain: w('S2_2', 'rain'), pipe: w('S2_2', 'pipe'),
    s3: tl.start('S2_3'), stop: w('S2_3', 'stop'), s4: tl.start('S2_4'), cont: w('S2_4', 'contingency'), kept: w('S2_4', 'kept'), touch: w('S2_4', 'touch'),
    s5: tl.start('S2_5'), margin: w('S2_5', 'margin'), s6: tl.start('S2_6'), shrink: w('S2_6', 'shrink'), news: w('S2_6', 'news'), e6: tl.end('S2_6') };
  const SU = [B.soil, B.prices, B.rain, B.pipe];
  const keys = [HOLD(from + 0.6, cam(K.hero, { s: 22, yaw: -0.15, fx: 18 })), HOLD(B.aside - 0.4, cam(K.jar, { s: 40, fx: 24, fy: 19, yaw: -0.3 })), HOLD(B.s2 + 0.4, cam(K.house, { s: 30, yaw: -0.25, fy: 16, fz: 6 })),
    HOLD(B.rain - 0.4, cam(K.house, { s: 30, yaw: 0.1, fy: 16, fz: 6 })), HOLD(B.s3 + 0.2, cam(K.hero, { s: 24, yaw: -0.2 })),
    HOLD(B.s4 + 0.4, cam(K.jar, { s: 34, yaw: -0.3, fx: 24.2, fz: 2.6, tx: 1250 })), HOLD(B.s5 + 0.4, cam(K.jar, { s: 38, yaw: -0.5, fx: 24.6, fz: 2.4, tx: 1250 })), HOLD(B.s6 + 0.2, cam(K.hero, { s: 22, yaw: 0.15, fx: 17 })), HOLD(to + 0.5, cam(K.hero, { s: 23, yaw: -0.1, fx: 17 }))];
  const inWin = (t) => t >= from && t < to;
  // second round of surprises after the fix (spread over S2_5–S2_6): each pulls a little from the jar
  const R2 = [B.s5 + 1.5, B.margin + 0.6, B.s6 + 1.4, B.shrink + 0.4];
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const rw = P(t, B.s4 - 0.2, B.s4 + 0.8);
    const hits = SU.reduce((a, t0) => a + P(t, t0, t0 + 0.4), 0);
    const g1 = 1.2 + 1.3 * P(t, from, B.soil), g2 = 2.5 + 2.5 * P(t, B.s5 + 1.0, B.e6 - 0.4);
    S.house.set(rw < 1 ? g1 : g2, P(t, B.pipe, B.stop) * (1 - rw));
    const lvA = Math.max(0.06, 0.95 - 0.22 * hits), lvB = 0.8 - 0.45 * P(t, B.s5 + 1.0, B.e6);
    S.money.set(lvA + (lvB - lvA) * rw, 'red', P(t, B.pipe, B.stop) * (1 - rw), null, 1);
    const fill = P(t, B.cont - 0.2, B.kept + 0.6) * (1 - 0.13 * R2.reduce((a, t0) => a + P(t, t0, t0 + 0.9), 0));
    S.jar.set(P(t, B.aside - 0.6, B.aside), fill, P(t, B.aside - 0.3, B.aside + 0.3) * (1 - P(t, B.cont - 0.4, B.cont)), U.bump(t, B.touch + 0.6, 1.2), P(t, B.margin - 0.6, B.margin));
    const fl = R2.map((t0) => P(t, t0, t0 + 0.9)).find((k) => k > 0 && k < 1) || 0; S.jar.flow(fl);
    S.surprises.forEach((b, i) => { b.set(P(t, SU[i] - 0.3, SU[i] + 0.4) * (1 - rw), 1, null, true); b.tint('red', P(t, SU[i], SU[i] + 0.4)); });
    env.counter(2, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Contingency', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MISTAKE TWO', [['no money kept aside', '#FFD2CA']]);
    chip(env, 'empty', S.jar.top(), P(t, B.aside, B.aside + 0.3) * (1 - P(t, B.s2 + 0.5, B.s2 + 1.0)), RED, 20, 26);
    note(env, P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'EVERY BUILD HAS SURPRISES', [['soil · prices · rain · changes', INK]], { w: 620, sub: '[VERIFY with your engineer]' });
    note(env, P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'EVERY RUPEE ALREADY ASSIGNED?', [['one surprise can stop the house', '#FFD2CA', P(t, B.stop - 0.4, B.stop)]], { w: 660 });
    chip(env, 'stalled', S.house.top(), P(t, B.stop - 0.2, B.stop + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 30, 26);
    note(env, P(t, B.cont - 0.4, B.cont) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THE FIX: A CONTINGENCY', [['a separate amount, kept aside', TEAL], ['not touched for normal work', INK, P(t, B.touch - 0.4, B.touch)]], { w: 640 });
    chip(env, 'kept aside, not spent', S.jar.top(), P(t, B.touch, B.touch + 0.3) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), BRAND.orange, 24, 26);
    note(env, P(t, B.s5 - 0.2, B.s5 + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)), 'HOW MUCH?', [['depends on your house, plot and estimate', INK], ['ask your engineer to suggest a margin', BRAND.orange, P(t, B.margin - 0.5, B.margin)]], { w: 720 });
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * f, 'KEEP IT APART', [['so you can see it shrink', INK], ['left over at the end = good news', TEAL, P(t, B.news - 0.5, B.news)]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['aside', 'surprises', 'stop', 'contingency', 'touch', 'margin', 'shrink', 'news'] };
};
