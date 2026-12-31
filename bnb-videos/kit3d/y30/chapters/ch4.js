// Y30 chapter 4 — Finishes (S4_1–S4_5). Four finishes on the small front fall away to one main finish + one accent (the stair tower).
// A panel of tiny busy tiles over the first-floor wall flickers red, then is replaced by the large calm surface (teal). Near the road: rain
// splash and dust streak the lower wall and the gate pillars (red); a darker plinth band slides in and the dirt wipes clean.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S4_2'), s3 = S('S4_3'), s4 = S('S4_4'), s5 = S('S4_5');
  const tMain = w('S4_1', 'main'), tAccent = w('S4_1', 'accent'), tTiles = w('S4_2', 'tiles'), tCrowd = w('S4_2', 'crowded'), tLarger = w('S4_2', 'larger');
  const tRoad = w('S4_3', 'road'), tSplash = w('S4_3', 'splashes'), tDust = w('S4_3', 'dust'), tKnock = w('S4_3', 'knocked'), tPlinth = w('S4_4', 'plinth'), tClean = w('S4_4', 'clean');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 24 })), HOLD(from + 3.4, Object.assign({}, C.front, { s: 26 })), HOLD(s2 - 0.3, Object.assign({}, C.front, { s: 26.5, yaw: -0.26 })),
    HOLD(s2 + 1.0, Object.assign({}, C.ffwin, { s: 32, yaw: -0.22, fz: 22 })), HOLD(s3 - 0.3, Object.assign({}, C.ffwin, { s: 33, yaw: -0.3, fz: 22 })),
    HOLD(s3 + 1.0, C.plinth), HOLD(s4 - 0.3, Object.assign({}, C.plinth, { s: 41, yaw: -0.48 })), HOLD(s4 + 1.0, Object.assign({}, C.plinth, { s: 34, yaw: -0.3, fz: 4 })),
    HOLD(s5 - 0.2, Object.assign({}, C.plinth, { s: 34.5, yaw: -0.34, fz: 4 })), HOLD(s5 + 0.9, Object.assign({}, C.wide, { s: 24 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 24.5, yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const dirt = P(t, tSplash - 0.3, tKnock + 0.4) * (1 - P(t, tClean - 0.8, tClean + 0.4));
    env.fs({ patches: P(t, from + 0.3, from + 1.8) * (1 - P(t, tMain - 0.2, tMain + 1.2)), accent: 1, tiles: P(t, tTiles - 0.4, tTiles + 0.3) * (1 - P(t, tLarger - 0.2, tLarger + 0.6)),
      tilesRed: U.win(t, tCrowd - 0.3, tLarger, 0.3) * (0.7 + 0.3 * Math.sin(t * 9)), plinth: t < s3 ? 1 : P(t, tPlinth - 0.4, tPlinth + 0.8), dirt, fixGlow: 0 });
    B.front.splash(t, P(t, tSplash - 0.3, tSplash + 0.3) * (1 - P(t, s4 - 0.2, s4 + 0.4)));
    env.rain(U.win(t, tSplash - 0.6, tDust + 0.4, 0.4) * 0.6);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 4, 'Finishes', from + 0.4);
    say(env, win(env, t, from + 3.6, s2) * f, 'FEWER FINISHES', 'One main finish', 'and one accent, in one place');
    chip(env, 'main finish', [13.2, 4.6, 23.4], win(env, t, tMain + 0.8, s2) * f, '#4A5F7A', -14, 22);
    chip(env, 'one accent', [19.2, 4.2, 25], win(env, t, tAccent, s2) * f, ORANGE, -14, 22);
    say(env, win(env, t, s2 + 0.2, s3) * f, 'THINK ABOUT SCALE', 'Tiny tiles look crowded', 'larger surfaces look calmer');
    chip(env, 'busy pattern', [13.2, 4.6, 29.4], win(env, t, tCrowd - 0.2, tLarger) * f, RED, -14, 22);
    chip(env, 'large, calm surface', [13.2, 4.6, 29.4], win(env, t, tLarger + 0.6, s3) * f, TEAL, -14, 22);
    say(env, win(env, t, s3 + 0.2, s4) * f, 'NEAR THE ROAD', 'splash, dust, knocks', null, { kc: '#FF8A7A' });
    chip(env, 'splash + dust', [13.6, 0.4, 5.6], win(env, t, tDust, s4 - 0.1) * f, RED, -16, 22);
    say(env, win(env, t, s4 + 0.2, s5) * f, 'A PLINTH BAND', 'harder, easy to wash', 'keeps the front clean longer', { kc: '#9FE3D6' });
    chip(env, 'plinth band', [13.6, 0.4, 2.6], win(env, t, tPlinth + 0.6, to - 0.3) * f, TEAL, 30, 22);
    say(env, win(env, t, s5 + 0.2, to) * f, 'EVERY TOWN IS DIFFERENT', 'ask your engineer', 'how each finish holds up');
  }
  return { from, to, keys, update, draw, words: ['main', 'accent', 'tiles', 'larger', 'plinth', 'clean'] };
}
