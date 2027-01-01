// Y40 chapter 4 — Colour (S4_1–S4_9). Three bands flash once; colour chips float beside the house and fly onto the bands in turn (body main
// colour, base a deeper shade, stair tower accent); neighbour houses rise on both sides; a loud chip clashes (red ring) and is swapped for a
// calmer one (teal ring); a test patch on the wall shifts as the sun moves morning → noon → evening; a "watch next" card links to Y18.
import { say, chip, win, watchNext, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S4_2'), s3 = S('S4_3'), s4 = S('S4_4'), s5 = S('S4_5'), s6 = S('S4_6'), s7 = S('S4_7'), s8 = S('S4_8'), s9 = S('S4_9');
  const tBands = w('S4_1', 'bands'), tMain = w('S4_2', 'main'), tDeeper = w('S4_3', 'deeper'), tDust = w('S4_3', 'dust'), tAcc = w('S4_4', 'accent'), tStreet = w('S4_5', 'street'), tNb = w('S4_5', 'neighbours');
  const tPhone = w('S4_6', 'phone'), tClash = w('S4_6', 'clash'), tVanish = w('S4_6', 'vanish'), tTest = w('S4_7', 'test'), tPatch = w('S4_7', 'patch'), tMorn = w('S4_7', 'morning'), tNoon = w('S4_7', 'noon'), tEve = w('S4_7', 'evening');
  const tLighter = w('S4_8', 'lighter');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.front, { s: 21, yaw: -0.36, fx: 17, tx: 1120 })), HOLD(s2 - 0.3, Object.assign({}, C.front, { s: 21.5, yaw: -0.42, fx: 17, tx: 1120 })),
    HOLD(s3 + 0.4, Object.assign({}, C.wide, { s: 19, yaw: -0.24, fx: 17, tx: 1120 })), HOLD(s5 - 0.3, Object.assign({}, C.wide, { s: 19.5, yaw: -0.3, fx: 17, tx: 1120 })),
    HOLD(s5 + 1.2, Object.assign({}, C.wide, { s: 11.5, pitch: 1.06, fy: 14, fz: 10, tx: 1060 })), HOLD(s6 - 0.3, Object.assign({}, C.wide, { s: 12, pitch: 1.06, fy: 14, fz: 10, tx: 1060, yaw: -0.36 })),
    HOLD(s6 + 1.0, Object.assign({}, C.wide, { s: 15, pitch: 1.08, fz: 12, tx: 1100 })), HOLD(s7 - 0.3, Object.assign({}, C.wide, { s: 15.5, pitch: 1.08, fz: 12, tx: 1100, yaw: -0.36 })),
    HOLD(s7 + 1.0, Object.assign({}, C.sun, { s: 13 })), HOLD(s9 - 0.3, Object.assign({}, C.sun, { s: 13.5, yaw: -0.3 })),
    HOLD(s9 + 0.9, Object.assign({}, C.wide, { s: 20, yaw: -0.2 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 20.5, yaw: -0.28 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const fly = (t0) => P(t, t0 - 0.1, t0 + 1.0);
    const clash = P(t, tClash - 0.2, tClash + 0.5) * (1 - P(t, tVanish + 0.4, tVanish + 1.2));
    env.fs({ bands: U.win(t, tBands - 0.4, s2 - 0.1, 0.4), paintBody: P(t, tMain + 0.5, tMain + 1.2), paintBase: P(t, tDeeper + 0.5, tDeeper + 1.2), paintTower: P(t, tAcc + 0.5, tAcc + 1.2),
      rowNb: P(t, tStreet - 0.3, tNb + 0.6), nbTint: P(t, tNb - 0.2, tNb + 0.8), clash, patch: P(t, tPatch - 0.3, tPatch + 0.8), patchU: t < tMorn ? 0.12 : U.lerp(U.lerp(0.12, 0.5, P(t, tNoon - 0.6, tNoon + 0.2)), 0.88, P(t, tEve - 0.6, tEve + 0.2)) });
    B.front.chip('body', U.win(t, s2 - 0.2, tMain + 1.1, 0.3), fly(tMain), U.win(t, tMain - 0.2, tMain + 0.5, 0.2));
    B.front.chip('base', U.win(t, s2 - 0.1, tDeeper + 1.1, 0.3), fly(tDeeper), U.win(t, tDeeper - 0.2, tDeeper + 0.5, 0.2));
    B.front.chip('tower', U.win(t, s2, tAcc + 1.1, 0.3), fly(tAcc), U.win(t, tAcc - 0.2, tAcc + 0.5, 0.2));
    B.front.chip('clash', U.win(t, tPhone - 0.3, tClash + 0.9, 0.3), fly(tClash - 0.8), U.win(t, tClash - 0.3, tClash + 1.0, 0.2));
    B.front.chip('calm', U.win(t, tVanish - 0.3, tVanish + 1.3, 0.3), P(t, tVanish + 0.1, tVanish + 1.0), U.win(t, tVanish, tVanish + 1.2, 0.2));
    const u = t < tTest ? 0.4 : U.lerp(U.lerp(0.12, 0.5, P(t, tNoon - 0.6, tNoon + 0.2)), 0.88, P(t, tEve - 0.6, tEve + 0.2));
    B.sun.set(P(t, tTest - 0.6, tTest) * (1 - P(t, s9 - 0.2, s9 + 0.4)), u);
    const warm = new env.THREE.Color(u < 0.3 ? '#FFD7A0' : u > 0.7 ? '#FFB27A' : '#FFFFFF'); env.stage.sun.color.lerp(warm, 0.5 * P(t, tTest, tTest + 0.6) * (1 - P(t, s9 - 0.2, s9 + 0.4)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 4, 'Colour', from + 0.4);
    say(env, win(env, t, from + 3.6, s2 - 0.1) * f, 'ON A G+1', 'let colour follow the bands');
    say(env, win(env, t, s2 + 0.1, s5 - 0.1) * f, 'COLOUR BY BAND', 'body: the main colour', 'base deeper \u00B7 tower the accent');
    chip(env, 'main colour', [15, 3.0, 19.6], win(env, t, tMain + 1.0, s5 - 0.2) * f, '#4A5F7A', -16, 22);
    chip(env, 'a shade deeper: hides dust', [12, 3.2, 8.6], win(env, t, tDust - 0.2, s5 - 0.2) * f, '#4A5F7A', 0, 22);
    chip(env, 'the accent', [24, 3.6, 27.4], win(env, t, tAcc + 1.0, s5 - 0.2) * f, ORANGE, -16, 22);
    say(env, win(env, t, s5 + 0.1, s7 - 0.1) * f, 'LOOK AT THE STREET', 'your house sits between neighbours');
    chip(env, 'clashes next door', [12, 2.6, 22.4], win(env, t, tClash + 0.3, tVanish + 0.6) * f, RED, -16, 22);
    chip(env, 'calmer', [12, 2.6, 22.4], win(env, t, tVanish + 1.0, s7 - 0.1) * f, TEAL, -16, 22);
    say(env, win(env, t, s7 + 0.1, s9 - 0.1) * f, 'TEST IT ON THE WALL', 'a large patch, seen morning,', 'noon and evening', { kc: '#9FE3D6' });
    const pk = win(env, t, tPatch + 0.6, s9 - 0.1) * f; const lab = t < tNoon - 0.3 ? 'morning' : t < tEve - 0.3 ? 'noon' : 'evening';
    chip(env, 'test patch \u00B7 ' + lab, [27.2, 22.5, 18.6], pk, '#4A5F7A', -18, 22);
    chip(env, 'often lighter outside', [27.2, 22.5, 12.6], win(env, t, tLighter - 0.2, s9 - 0.1) * f, TEAL, 18, 22);
    watchNext(env, win(env, t, s9 + 0.1, to) * f, 'Low budget elevation ideas', 'budget colour ideas for the front');
  }
  return { from, to, keys, update, draw, words: ['bands', 'main', 'deeper', 'accent', 'street', 'clash', 'test', 'lighter'] };
}
