// Y21 chapter 5 — Black cotton soil (S5_1–S5_7). Plot B's middle layer turns into dark black-cotton soil. "swells when wet": rain, the band
// thickens, house B lifts on one side (red arrow up); "shrinks when it dries": rain stops, it shrinks (red arrow down); "season after season":
// the cycle repeats and red cracks open in house B's wall and widen. "Tell your engineer early" (helmet); four teal option boards pop in
// (deeper footing · another foundation type · replace some soil · apron + drains, with a teal apron); the down-pipe outlet turns away from the
// foundation; "your engineer's decision, after the soil test"; headline "Respect black soil".
// [VERIFY: black cotton soil behaviour and its link to cracks in this region; the options; keeping water away from the foundation — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), black: w('S5_1', 'black'), s2: tl.start('S5_2'), karn: w('S5_2', 'karnataka'), dark: w('S5_2', 'dark'), swells: w('S5_2', 'swells'), wet: w('S5_2', 'wet'), shrinks: w('S5_2', 'shrinks'), dries: w('S5_2', 'dries'),
    s3: tl.start('S5_3'), push: w('S5_3', 'push'), season: w('S5_3', 'season'), cracks: w('S5_3', 'cracks'), s4: tl.start('S5_4'), early: w('S5_4', 'early'),
    s5: tl.start('S5_5'), firmer: w('S5_5', 'firmer'), different: w('S5_5', 'different'), replacing: w('S5_5', 'replacing'), plinth: w('S5_5', 'plinth'),
    s6: tl.start('S5_6'), away: w('S5_6', 'away'), s7: tl.start('S5_7'), decision: w('S5_7', 'decision'), test: w('S5_7', 'test') };
  const keys = [HOLD(from + 0.6, cam(K.blockB, { s: 34, yaw: 0.35, fz: 4.5 })), HOLD(B.swells - 0.4, cam(K.houseB, { s: 26, yaw: 0.25, fz: 8, fy: 6 })),
    HOLD(B.s3 + 1.0, cam(K.houseB, { s: 24, yaw: 0.45, fz: 9.5, fy: 7 })), HOLD(B.s4 + 0.2, cam(K.houseB, { s: 20, yaw: 0.3, fz: 7, fy: 4 })),
    HOLD(B.s5 + 0.4, cam(K.options, {})), HOLD(B.s6 - 0.1, cam(K.houseB, { s: 40, fx: 28, fy: 9.5, fz: 7, yaw: 0.55, tx: 1100 })),
    HOLD(B.s7 + 0.2, cam(K.houseB, { s: 20, yaw: 0.2, fz: 8, fy: 6 })), HOLD(to + 0.5, cam(K.houseB, { s: 20, yaw: 0.05, fz: 8, fy: 6 }))];
  const inWin = (t) => t >= from && t < to;
  // swell cycle: +1 while wet, −0.5 while dry, repeating through "season after season"
  const swellAt = (t) => { if (t < B.swells - 0.3) return 0; if (t < B.shrinks - 0.3) return P(t, B.swells - 0.3, B.swells + 0.8); if (t < B.s3) return 1 - 1.5 * P(t, B.shrinks - 0.3, B.shrinks + 0.8);
    if (t < B.s4) { const u = (t - B.s3) / 2.6; return -0.5 + 1.5 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * u + Math.PI)) ; } return (-0.5 + 1.5 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * (B.s4 - B.s3) / 2.6 + Math.PI))) * (1 - P(t, B.s4, B.s4 + 1.2)); };
  const rainAt = (t) => { if (t < B.s3) return P(t, B.swells - 0.6, B.swells) * (1 - P(t, B.shrinks - 0.6, B.shrinks - 0.2)); if (t < B.s4) { const u = ((t - B.s3) / 2.6) % 1; return u < 0.5 ? Math.sin(Math.PI * u * 2) : 0; } return 0; };
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const sw = swellAt(t); C.band.set(0, P(t, B.black - 0.4, B.black + 0.8), sw, 0); C.houses.tiltB(sw);
    env.rain(rainAt(t) * 0.9); C.sun.set(0);
    C.wallCracks.set(P(t, B.push - 0.3, B.cracks + 0.4), 1 + 0.8 * P(t, B.cracks, B.s4));
    C.arrows.swellUp.set(P(t, B.swells - 0.2, B.swells + 0.4) * (1 - P(t, B.shrinks - 0.5, B.shrinks - 0.2))); C.arrows.shrinkDown.set(P(t, B.shrinks - 0.2, B.shrinks + 0.4) * (1 - P(t, B.s3 + 0.4, B.s3 + 0.8)));
    C.helmet.set(P(t, B.early - 0.5, B.early + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)), 30.6, 1.4);
    const ot = [B.firmer, B.different, B.replacing, B.plinth]; C.options.forEach((o, i) => o.set(P(t, ot[i] - 0.4, ot[i] + 0.3) * (1 - P(t, B.s6 - 0.5, B.s6 - 0.1))));
    C.apron.set(P(t, B.plinth - 0.2, B.plinth + 0.6) * f); C.drain.set(P(t, B.s6 - 0.8, B.s6 - 0.3) * f, P(t, B.away - 0.4, B.away + 0.5), P(t, B.s6 - 0.4, B.s6) * f);
    env.counter(5, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Black cotton soil', from + 0.4);
    chip(env, 'black cotton soil', C.band.mid, P(t, B.dark - 0.3, B.dark + 0.1) * (1 - P(t, B.swells - 0.5, B.swells - 0.2)), '#4A5F7A', 0, 26);
    const a2 = P(t, B.karn - 0.4, B.karn) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'COMMON IN NORTH KARNATAKA', [['swells when wet', RED, 0.3 + 0.7 * P(t, B.swells - 0.3, B.swells)], ['shrinks when it dries', RED, 0.3 + 0.7 * P(t, B.shrinks - 0.3, B.shrinks)]]);
    const a3 = P(t, B.push - 0.4, B.push) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'SEASON AFTER SEASON', [['it pushes and pulls', INK], ['cracks in walls and floors', RED, P(t, B.cracks - 0.4, B.cracks)]]);
    const a4 = P(t, B.early - 0.5, B.early - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'BLACK COTTON SOIL ON YOUR PLOT?', [['tell your engineer early', BRAND.orange]]);
    const a5 = P(t, B.firmer - 0.5, B.firmer - 0.1) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a5, 'YOUR ENGINEER MAY SUGGEST', [['one of these options', TEAL]], { sub: '[which one fits: engineer, after the soil test]' });
    chip(env, 'away from the foundation', C.drain.out, P(t, B.away - 0.1, B.away + 0.3) * (1 - P(t, B.s7 - 0.3, B.s7)), TEAL, 40, 24);
    const a7 = P(t, B.decision - 0.5, B.decision - 0.1) * f;
    note(env, a7, "YOUR ENGINEER'S DECISION", [['Respect black soil', BRAND.orange]], { sub: 'after the soil test' });
  }
  return { from, to, keys, update, draw, words: ['black', 'swells', 'shrinks', 'cracks', 'early', 'firmer', 'different', 'replacing', 'plinth', 'away', 'decision'] };
};
