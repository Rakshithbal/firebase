// Y41 chapter 2 — Slope (S2_1–S2_7). Plot 1 tilts (higher at the back-right = south-west, lower at the front-left = north-east); 3D water beads roll
// across it following an orange arrow. Rain; the road strip rises higher than the plot and beads pour in from it (red); a neighbour house appears and a
// faint flood line rises on its wall, then fades; filling soil tips onto the plot; a 3D "Engineer first" sign; finally the plot levels and the beads
// run neatly into a teal drain at its front edge.
import { card, chip, wordOf, SOFT, TEAL, RED } from './_y41.js';
export default (env) => {
  const { U, tl, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams; const ZT = K.ZT;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { slope: w('S2_1', 'slope'), s2: tl.start('S2_2'), higher: w('S2_2', 'higher'), south: w('S2_2', 'south'), lower: w('S2_2', 'lower'), north: w('S2_2', 'north'),
    s3: tl.start('S2_3'), practical: w('S2_3', 'practical'), rain: w('S2_3', 'rainwater'), s4: tl.start('S2_4'), walk: w('S2_4', 'walk'), road: w('S2_4', 'road'), neighbours: w('S2_4', 'neighbours'),
    flooded: w('S2_4', 'flooded'), s5: tl.start('S2_5'), filling: w('S2_5', 'filling'), filled: w('S2_5', 'filled'), foundation: w('S2_5', 'foundation'), s6: tl.start('S2_6'), engineer: w('S2_6', 'engineer'),
    s7: tl.start('S2_7'), adjusted: w('S2_7', 'adjusted'), levelled: w('S2_7', 'levelled'), drainage: w('S2_7', 'drainage'), harder: w('S2_7', 'harder') };
  const V1 = Object.assign({}, C.plot1, { s: 57.6, fx: 18, fy: 19, yaw: -0.42, pitch: 0.82 }), V1b = Object.assign({}, V1, { s: 64, yaw: -0.3 });
  const VR = Object.assign({}, C.plot1, { s: 48, fx: 19, fy: 14, fz: 1, yaw: -1.2, pitch: 1.18 }), VN = Object.assign({}, C.plot1, { s: 48, fx: 23, fy: 17, fz: 2, yaw: -0.72, pitch: 0.72 });
  const VS = Object.assign({}, C.front, { s: 41.6, fx: 24, fy: 12, fz: 3, yaw: -0.35, pitch: 0.8 }), VD = Object.assign({}, C.plot1, { s: 64, fx: 18, fy: 16, yaw: -0.38, pitch: 0.78 });
  const keys = [HOLD(from + 1.0, Object.assign({}, V1, { s: 48 })), HOLD(B.s2 - 0.2, V1), HOLD(B.s3 - 0.3, V1b), HOLD(B.s4 + 0.2, VR), HOLD(B.neighbours - 0.6, Object.assign({}, VR, { yaw: -0.66 })),
    HOLD(B.neighbours + 0.8, VN), HOLD(B.s5 - 0.2, Object.assign({}, VN, { yaw: -0.64 })), HOLD(B.s5 + 1.2, Object.assign({}, VR, { yaw: -0.5 })), HOLD(B.s6 - 0.3, Object.assign({}, VR, { yaw: -0.45 })),
    HOLD(B.s6 + 0.9, VS), HOLD(B.s7 - 0.1, Object.assign({}, VS, { yaw: -0.3 })), HOLD(B.s7 + 1.2, VD), HOLD(to + 0.4, Object.assign({}, VD, { yaw: -0.5, s: 60.8 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    // tradition: tilt up at the back-right (south-west), beads roll to the front-left (north-east)
    const tiltA = env.smooth(P(t, B.slope - 0.2, B.slope + 1.0)) * (1 - env.smooth(P(t, B.s4 - 0.2, B.s4 + 0.8))) + 0.6 * env.smooth(P(t, B.s7 - 0.3, B.s7 + 0.6)) * (1 - env.smooth(P(t, B.levelled - 0.3, B.levelled + 0.6)));
    // below the road: the plot sinks, the road rises; back to normal for the last line
    const low = env.smooth(P(t, B.road - 0.6, B.road + 0.2)) * (1 - env.smooth(P(t, B.s7 - 0.5, B.s7 + 0.3)));
    K.P1.tilt(0.1 * tiltA, 0.075 * tiltA, 1.15 * tiltA, -0.34 * low);
    K.P1.glow(Math.max(0.45 * P(t, B.higher - 0.3, B.higher + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.2)), 0), BRAND.orange);
    const red = P(t, B.road - 0.1, B.road + 0.4) * (1 - P(t, B.s5 + 0.4, B.s5 + 1.0)); if (red > 0.01) K.P1.glow(0.85 * red, RED);
    K.slopeArrow.set(P(t, B.lower - 0.4, B.lower + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)), [21.2, 25.5], [15.2, 15.0]);
    K.flow(K.beads, P(t, B.lower - 0.2, B.lower + 0.4) * (1 - P(t, B.s4 - 0.4, B.s4)), t, [[21.6, 26.2, ZT], [14.6, 13.8, ZT]], { n: 16, speed: 0.32, spread: 3.2, r: 0.3 });
    env.rain(0.9 * P(t, B.s3 + 0.6, B.rain) * (1 - P(t, B.s5 - 0.6, B.s5 + 0.2)));
    K.roads.front.set(P(t, B.s3 + 0.4, B.s3 + 1.4) * f, U.lerp(-0.06, 1.7, low));
    K.flow(K.beadsR, P(t, B.road + 0.1, B.road + 0.5) * (1 - P(t, B.flooded + 0.3, B.flooded + 0.9)), t, [[18, 9.2, 1.7], [18, 11.6, 1.5], [18, 13.8, -0.04], [18, 22, -0.04]], { n: 16, speed: 0.4, spread: 6.5, r: 0.3 });
    K.neighbour.set(P(t, B.neighbours - 0.5, B.neighbours + 0.3) * (1 - P(t, B.s6 - 0.2, B.s6 + 0.6)));
    K.neighbour.flood(env.smooth(P(t, B.flooded - 0.2, B.flooded + 1.2)), P(t, B.flooded - 0.2, B.flooded + 0.2) * (1 - P(t, B.s5 + 0.6, B.s5 + 1.6)));
    K.fill.set(P(t, B.filling - 0.3, B.filling + 0.7) * (1 - P(t, B.s7 - 0.5, B.s7 + 0.3)), P(t, B.filling + 0.6, B.filled + 0.4) * (1 - P(t, B.s7 - 0.5, B.s7 + 0.3)));
    K.sign.set(P(t, B.engineer - 0.4, B.engineer + 0.4) * (1 - P(t, B.s7 + 0.4, B.s7 + 1.0)), 'engineer', 28.5, 3.2, 0.08, 1.35);
    // levelled: beads run neatly into the teal drain at the front edge
    K.drain.set(P(t, B.s7 - 0.6, B.s7 + 0.2) * f, P(t, B.drainage - 0.6, B.drainage) * f);
    const nb = P(t, B.levelled + 0.3, B.levelled + 0.8) * f; if (nb > 0.01) K.flow(K.beads, nb, t, [[18, 24.5, ZT], [18, 13.4, ZT], [18, 12.6, -0.35]], { n: 16, speed: 0.3, spread: 7.6, r: 0.28 }); }
  function draw(t) { if (!inWin(t)) return;
    env.chapterCard(t, 2, 'Slope', from + 0.4);
    const a1 = P(t, B.s2, B.s2 + 0.35) * (1 - P(t, B.s3 - 0.4, B.s3)) * P(t, from + 3.0, from + 3.4);
    card(env, 'TRADITIONAL GUIDANCE', [['A little higher: south · west', BRAND.orange], 'gently lower: north · east'], a1, { size: 44 });
    chip(env, 'south-west · higher', K.P1.onTop(22.2, 26.8, 0.6), P(t, B.south, B.south + 0.35) * (1 - P(t, B.s3 - 0.4, B.s3)), BRAND.orange, -70, 24);
    chip(env, 'north-east · lower', K.P1.onTop(13.8, 13.2, 0.6), P(t, B.north, B.north + 0.35) * (1 - P(t, B.s3 - 0.4, B.s3)), '#3E6A9A', -70, 24);
    const a2 = P(t, B.s3, B.s3 + 0.35) * (1 - P(t, B.s5 - 0.4, B.s5));
    card(env, 'THE PRACTICAL QUESTION', ['Where does the', ['rainwater go?', '#7CC8F2']], a2, { size: 48 });
    chip(env, 'lower than the road', [18, 10.5, 1.6], P(t, B.road + 0.2, B.road + 0.6) * (1 - P(t, B.neighbours - 0.2, B.neighbours + 0.2)), RED, -80, 24);
    chip(env, 'water from the neighbours', [25.8, 16, 3.5], P(t, B.neighbours + 0.2, B.neighbours + 0.6) * (1 - P(t, B.flooded - 0.2, B.flooded + 0.1)), RED, -80, 24);
    chip(env, 'ever flooded?', K.neighbour.wall, P(t, B.flooded + 0.2, B.flooded + 0.6) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), RED, -90, 24);
    const a3 = P(t, B.s5, B.s5 + 0.35) * (1 - P(t, B.s7 - 0.4, B.s7));
    card(env, 'BELOW ROAD LEVEL?', ['It may need filling', ['filled ground: careful foundations', '#F7A06A']], a3, { size: 42 });
    chip(env, 'filling', [18, 20, 3.0], P(t, B.filling + 0.3, B.filling + 0.7) * (1 - P(t, B.s6 - 0.3, B.s6)), '#7A4A28', -70, 24);
    const a4 = P(t, B.s7, B.s7 + 0.35) * (1 - P(t, to - 0.6, to - 0.2));
    card(env, 'GENERALLY', [['A gentle slope: levelled', TEAL], 'low-lying drainage: hard to fix'], a4, { size: 44 });
    chip(env, 'drain', [20.5, 12.3, 0.2], P(t, B.drainage, B.drainage + 0.35) * (1 - P(t, to - 0.6, to - 0.2)), TEAL, -60, 24); }
  return { from, to, keys, update, draw, words: ['slope', 'higher', 'south', 'west', 'lower', 'north', 'east', 'rainwater', 'road', 'neighbours', 'flooded', 'filling', 'foundation', 'engineer', 'levelled', 'drainage'] };
};
