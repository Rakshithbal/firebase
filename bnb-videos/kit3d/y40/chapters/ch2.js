// Y40 chapter 2 — Balconies (S2_1–S2_9). The side balcony is singled out; it pushes out as a projecting balcony and a sun arc throws a deep
// shadow under it ("depth"); a cantilever glow (orange slab edge, teal support line at the wall) with "designed by your engineer"; a teal setback
// line on the yard with "projection rules: check locally"; then it sinks into the wall as a recessed balcony (shaded on three sides, rain outside),
// the floor-area trade-off; then the mix (partly recessed + a small lip); two chairs and a drying rack test the space; the railing glows teal.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S2_2'), s3 = S('S2_3'), s4 = S('S2_4'), s5 = S('S2_5'), s6 = S('S2_6'), s7 = S('S2_7'), s8 = S('S2_8'), s9 = S('S2_9');
  const tBig = w('S2_1', 'biggest'), tProj = w('S2_2', 'projecting'), tShadow = w('S2_2', 'shadow'), tDeeper = w('S2_2', 'deeper'), tCant = w('S2_3', 'cantilever'), tEng = w('S2_3', 'engineer');
  const tSet = w('S2_4', 'setback'), tRules = w('S2_4', 'rules'), tRec = w('S2_5', 'recessed'), tThree = w('S2_5', 'three'), tPriv = w('S2_5', 'private'), tRain = w('S2_5', 'drier');
  const tArea = w('S2_6', 'area'), tMix = w('S2_7', 'mix'), tLip = w('S2_7', 'lip'), tChairs = w('S2_8', 'chairs'), tDry = w('S2_8', 'drying'), tScreen = w('S2_8', 'screening');
  const tRail = w('S2_9', 'railing'), tKids = w('S2_9', 'children'), tLines = w('S2_9', 'lines');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 21 })), HOLD(s2 - 0.3, Object.assign({}, C.balcony, { s: 40, yaw: -0.5 })),
    HOLD(s2 + 1.0, Object.assign({}, C.balside, { s: 42 })), HOLD(tShadow + 0.2, Object.assign({}, C.sun, { s: 17, fx: 12, fz: 15 })), HOLD(s3 - 0.3, Object.assign({}, C.sun, { s: 17.5, fx: 12, fz: 15, yaw: -0.3 })),
    HOLD(s3 + 0.8, Object.assign({}, C.balside, { s: 44, pitch: 1.08, fz: 12 })), HOLD(s4 - 0.3, Object.assign({}, C.balside, { s: 45, pitch: 1.08, fz: 12, yaw: -0.96 })),
    HOLD(s4 + 1.0, Object.assign({}, C.yard, { s: 22 })), HOLD(s5 - 0.3, Object.assign({}, C.yard, { s: 22.5, yaw: -0.56 })),
    HOLD(s5 + 1.0, Object.assign({}, C.balcony, { s: 46, yaw: -0.2, pitch: 1.2 })), HOLD(s7 - 0.3, Object.assign({}, C.balcony, { s: 47, yaw: -0.28, pitch: 1.2 })),
    HOLD(s7 + 1.0, Object.assign({}, C.balside, { s: 38, yaw: -0.7 })), HOLD(s8 - 0.3, Object.assign({}, C.balside, { s: 38.5, yaw: -0.76 })),
    HOLD(s8 + 1.0, Object.assign({}, C.balcony, { s: 54, pitch: 1.0, fz: 14.2, fy: 6 })), HOLD(s9 - 0.3, Object.assign({}, C.balcony, { s: 55, pitch: 1.0, fz: 14.2, fy: 6, yaw: -0.5 })),
    HOLD(s9 + 1.0, Object.assign({}, C.balcony, { s: 48, yaw: -0.3, pitch: 1.12, fz: 15 })), HOLD(to + 0.4, Object.assign({}, C.balcony, { s: 49, yaw: -0.36, pitch: 1.12, fz: 15 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const pushOut = P(t, tProj - 0.3, tProj + 1.0), sinkIn = P(t, tRec - 0.3, tRec + 1.4), mixK = P(t, tMix - 0.3, tMix + 1.2);
    let balP = U.lerp(0.55, 1, pushOut); balP = U.lerp(balP, 0, sinkIn); balP = U.lerp(balP, 0.35, mixK);
    const balR = U.lerp(0, 1, sinkIn) * (1 - 0.25 * mixK);
    env.fs({ stone: 0, texture: 0, wood: 0, paintBody: 0, paintBase: 0, paintTower: 0, balP, balR,
      shadow: P(t, tShadow - 0.3, tShadow + 0.8) * (1 - P(t, s4 - 0.4, s4 + 0.2)), cant: U.win(t, tCant - 0.2, s4 - 0.1, 0.4), setback: U.win(t, tSet - 0.4, s5 + 0.2, 0.5),
      chairs: P(t, tChairs - 0.4, tChairs + 0.6) * (1 - P(t, s9 + 0.6, s9 + 1.4)), rack: P(t, tDry - 0.4, tDry + 0.6) * (1 - P(t, s9 + 0.6, s9 + 1.4)), railGlow: U.win(t, tRail - 0.2, to - 0.2, 0.4) });
    B.sun.set(U.win(t, tShadow - 0.6, s3 + 0.4, 0.5), 0.42);
    env.rain(U.win(t, tRain - 0.6, s6 + 0.6, 0.5) * 0.8);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 2, 'Balconies', from + 0.4);
    say(env, win(env, t, from + 3.6, s2 - 0.1) * f, 'THE BIGGEST FEATURE', 'on most 30\u00D740 fronts', 'choose its type with care');
    chip(env, 'balcony', [8.2, 2.2, 16.5], win(env, t, tBig, s2) * f, ORANGE, -16, 24);
    say(env, win(env, t, s2 + 0.1, s3 - 0.1) * f, 'A PROJECTING BALCONY', 'sticks out from the wall', 'strong shadow, a deeper front');
    chip(env, 'depth', [8.2, 3.0, 9.6], win(env, t, tDeeper - 0.6, s3) * f, ORANGE, 0, 24);
    say(env, win(env, t, s3 + 0.1, s4 - 0.1) * f, 'IT\u2019S A CANTILEVER', 'a slab held only at one end', 'designed by your engineer', { kc: '#FFB37E', c2: '#9FE3D6' });
    chip(env, 'held at one end', [4.0, 6, 10.4], win(env, t, tCant + 0.4, s4 - 0.2) * f, TEAL, 14, 22);
    say(env, win(env, t, s4 + 0.1, s5 - 0.1) * f, 'OVER THE SETBACK', 'how far it can project', 'is set by local rules');
    chip(env, 'setback: check local rules', [15, 2.3, 18.6], win(env, t, tSet + 0.3, s5) * f, TEAL, 18, 22);
    say(env, win(env, t, s5 + 0.1, s6 - 0.1) * f, 'A RECESSED BALCONY', 'cut into the house', 'shaded \u00B7 private \u00B7 drier', { kc: '#9FE3D6' });
    chip(env, 'shaded on three sides', [8.2, 7.4, 19.4], win(env, t, tThree, s6) * f, TEAL, -16, 22);
    chip(env, 'stays drier', [8.2, 5.4, 13.0], win(env, t, tRain - 0.2, s6) * f, TEAL, 16, 22);
    say(env, win(env, t, s6 + 0.1, s7 - 0.1) * f, 'THE TRADE-OFF', 'it takes some floor area', 'from the room behind it');
    chip(env, 'less room inside', [8.2, 9.6, 16], win(env, t, tArea - 0.3, s7) * f, '#4A5F7A', -16, 22);
    say(env, win(env, t, s7 + 0.1, s8 - 0.1) * f, 'MANY GOOD FRONTS', 'use a mix', 'partly recessed, a small lip');
    chip(env, 'small lip', [8.2, 4.8, 11.4], win(env, t, tLip - 0.2, s8) * f, ORANGE, 16, 22);
    say(env, win(env, t, s8 + 0.1, s9 - 0.1) * f, 'WHAT IS IT FOR?', 'sitting needs room for chairs', 'drying needs sun and some screening');
    chip(env, 'chairs', [5.8, 6.0, 15.8], win(env, t, tChairs + 0.3, s9) * f, ORANGE, -16, 22);
    chip(env, 'drying', [10.4, 6.0, 16.6], win(env, t, tDry + 0.3, s9) * f, ORANGE, -16, 22);
    say(env, win(env, t, s9 + 0.1, to) * f, 'THE RAILING', 'safe, especially for children', 'and in line with the house', { kc: '#9FE3D6' });
    chip(env, 'safe for children', [8.2, 4.6, 16.0], win(env, t, tKids - 0.3, to - 0.2) * f, TEAL, -18, 22);
  }
  return { from, to, keys, update, draw, words: ['balcony', 'projecting', 'shadow', 'cantilever', 'engineer', 'setback', 'recessed', 'mix', 'railing', 'children'] };
}
