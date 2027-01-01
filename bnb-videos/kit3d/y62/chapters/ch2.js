// Y62 chapter 2 — Hot lines (S2_1–S2_7). The orange hot runs glow (others dim) from the geyser and the terrace solar heater to the bath area and the
// kitchen (S2_1); a sag rig: a pipe not made for heat takes hot water, droops red and drips, then a teal pipe replaces it (S2_2); the CPVC and PPR
// samples light up together, "usually one of these two" (S2_3), "your plumber's choice: local practice · fittings nearby" (S2_4); a magnifier over the
// printed line on a sample (blank blocks) (S2_5); the terrace solar heater, "say so early" (S2_6); the geyser starts far from the bath, the long run
// is marked, then the geyser slides close and the run shrinks (S2_7).
// [VERIFY: hot water on unsuitable pipes; CPVC and PPR as the usual hot-line choices; markings printed on pipes; solar-heater water temperatures — plumber / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, A = C.at;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), gey: w('S2_1', 'geyser'), sol: w('S2_1', 'solar'), bath: w('S2_1', 'bathroom'), kit: w('S2_1', 'kitchen'),
    s2: tl.start('S2_2'), hard: w('S2_2', 'hard'), soft: w('S2_2', 'soften'), sag: w('S2_2', 'sag'), leak: w('S2_2', 'leaking'), time: w('S2_2', 'time'),
    s3: tl.start('S2_3'), cp: w('S2_3', 'cpvc'), pp: w('S2_3', 'ppr'), s4: tl.start('S2_4'), local: w('S2_4', 'local'), fit: w('S2_4', 'fittings'),
    s5: tl.start('S2_5'), made: w('S2_5', 'made'), printed: w('S2_5', 'printed'), s6: tl.start('S2_6'), early: w('S2_6', 'early'), vhot: w('S2_6', 'very'), suits: w('S2_6', 'suits'),
    s7: tl.start('S2_7'), short: w('S2_7', 'short'), close: w('S2_7', 'close'), wait: w('S2_7', 'waiting'), wasted: w('S2_7', 'wasted') };
  const FIX = B.s3 - 1.4;
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 23, yaw: -0.22 })), HOLD(B.sol - 0.3, cam(K.terrace, { fx: 13, fy: 28, s: 34, yaw: -0.3 })), HOLD(B.bath, cam(K.house, { s: 26, yaw: -0.1 })),
    HOLD(B.s2 + 0.2, cam(K.samples, { fx: 15, s: 92, yaw: -0.15, ty: 640, fz: 1.2 })), HOLD(B.leak, cam(K.samples, { fx: 15, s: 104, yaw: 0.05, ty: 640, fz: 1.0 })),
    HOLD(B.s3 + 0.9, cam(K.samples, { s: 50, yaw: -0.08 })), HOLD(B.s5 + 0.2, cam(K.samples, { fx: 7.4, s: 120, yaw: -0.1, tx: 1280, ty: 640, fz: 0.45 })),
    HOLD(B.s6 + 0.1, cam(K.terrace, { fx: 11, fy: 29, s: 46, yaw: -0.2, fz: 19 })), HOLD(B.s7 + 0.1, cam(K.ff, { s: 40, fx: 16, yaw: -0.1 })), HOLD(to + 0.5, cam(K.ff, { s: 41, fx: 17, yaw: 0.02 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.lines.all(1); const gx = 8.5 + (22 - 8.5) * U.easeInOut(P(t, B.close - 0.3, B.close + 1.2)); C.geyser.set(1, gx, 1, 0);
    const hotOn = P(t, from + 0.3, from + 1.0) * (1 - P(t, B.s2 - 0.3, B.s2)) + P(t, B.s7 - 0.2, B.s7 + 0.4);
    C.lines.look([hotOn, 0, 0, 0], [0, 0.7, 0.7, 0.7].map((v) => v * Math.max(hotOn, 0.5)));
    C.geyser.set(1, gx, 1, hotOn);
    C.sagRig.set({ p: P(t, B.s2 - 0.2, B.s2 + 0.5) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2)), heat: P(t, B.hard - 0.2, B.hard + 0.3), droop: P(t, B.soft - 0.2, B.sag + 0.5) * (1 - P(t, FIX - 0.1, FIX)),
      drip: P(t, B.leak - 0.2, B.leak + 0.2) * (1 - P(t, FIX - 0.2, FIX)), fix: P(t, FIX, FIX + 0.6), t });
    const sa = P(t, B.s3 + 0.1, B.s3 + 0.8) * (1 - P(t, B.s6 - 0.4, B.s6));
    S.cpvc.set(sa, P(t, B.cp - 0.1, B.cp + 0.3) * (1 - P(t, B.s5 - 0.2, B.s5))); S.ppr.set(sa, P(t, B.pp - 0.1, B.pp + 0.3) * (1 - P(t, B.s5 - 0.2, B.s5))); S.upvc.set(sa * (1 - P(t, B.cp - 0.3, B.cp + 0.3)));
    S.cpvc.print(P(t, B.s5, B.s5 + 0.5)); C.mag.set(P(t, B.printed - 0.5, B.printed) * (1 - P(t, B.s6 - 0.4, B.s6)), S.cpvc.printAt);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Hot lines', from + 0.4);
    const a1 = (a) => P(t, a - 0.1, a + 0.3) * (1 - P(t, B.s2 - 0.4, B.s2));
    chip(env, 'geyser', C.geyser.at(), a1(B.gey), BRAND.orange, 50, 24); chip(env, 'solar heater', C.lines.hot.at.solar, a1(B.sol), BRAND.orange, 20, 24);
    chip(env, 'bathroom', C.lines.hot.at.basin, a1(B.bath), '#2F5F92', 30, 24); chip(env, 'kitchen', C.lines.hot.at.kitchen, a1(B.kit), '#2F5F92', 30, 24);
    note(env, P(t, B.hard - 0.4, B.hard) * (1 - P(t, FIX - 0.3, FIX)), 'NOT MADE FOR HEAT?', [['it can soften and sag', RED, P(t, B.soft - 0.3, B.soft)], ['and leak at the joints', RED, P(t, B.leak - 0.3, B.leak)]], { w: 600 });
    chip(env, 'made for hot water', C.sagRig.top, P(t, FIX + 0.3, FIX + 0.7) * (1 - P(t, B.s3, B.s3 + 0.3)), TEAL, 0, 26);
    note(env, P(t, B.cp - 0.4, B.cp) * (1 - P(t, B.s4 - 0.3, B.s4)), 'FOR HOT LINES, USUALLY', [['CPVC or PPR', BRAND.orange], ['both are commonly used', INK, P(t, B.pp + 0.4, B.pp + 0.8)]], { w: 600 });
    note(env, P(t, B.s4, B.s4 + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5)), "YOUR PLUMBER'S CHOICE", [['local practice', INK, P(t, B.local - 0.3, B.local)], ['fittings available nearby', INK, P(t, B.fit - 0.3, B.fit)]], { w: 600 });
    note(env, P(t, B.made - 0.4, B.made) * (1 - P(t, B.s6 - 0.3, B.s6)), 'WHAT MATTERS MORE', [['pipe + fittings made for hot water', INK], ["ask what's printed on the pipe", BRAND.orange, P(t, B.printed - 0.3, B.printed)]], { w: 680 });
    chip(env, 'solar heater', C.lines.hot.at.solar, P(t, B.s6, B.s6 + 0.4) * (1 - P(t, B.s7 - 0.3, B.s7)), BRAND.orange, 20, 24);
    note(env, P(t, B.early - 0.4, B.early) * (1 - P(t, B.s7 - 0.3, B.s7)), 'SOLAR HEATER? SAY SO EARLY', [['its water can get very hot', INK, P(t, B.vhot - 0.3, B.vhot)], ['ask if the pipe suits that', TEAL, P(t, B.suits - 0.3, B.suits)]], { w: 660 });
    chip(env, 'long hot run = waiting', [15, A.YG, A.FL2 + 3.5], P(t, B.short - 0.3, B.short) * (1 - P(t, B.close, B.close + 0.3)), RED, 30, 24);
    chip(env, 'short run', [23, A.YG, A.FL2 + 3.5], P(t, B.close + 1.2, B.close + 1.6) * f, TEAL, 30, 24);
    note(env, P(t, B.s7 + 0.2, B.s7 + 0.6) * f, 'KEEP HOT LINES SHORT', [['less waiting', INK, P(t, B.wait - 0.3, B.wait)], ['less water wasted', TEAL, P(t, B.wasted - 0.3, B.wasted)]], { w: 600 });
  }
  return { from, to, keys, update, draw, words: ['geyser', 'solar', 'bathroom', 'kitchen', 'hard', 'soften', 'sag', 'leaking', 'cpvc', 'ppr', 'local', 'fittings', 'made', 'printed', 'early', 'hot', 'suits', 'short', 'waiting', 'wasted'] };
};
