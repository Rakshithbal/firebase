// Y18 chapter 4 — Low-maintenance finishes (S4_1–S4_7). A 3D DAY ONE / TEN YEARS LATER board flips (no numbers on it).
// Three swatch slabs on stands: painted plaster · gentle texture · brick. Rain: a wall with no sunshade streaks (red); a sunshade's drip edge throws
// water clear (teal); the sloped parapet top is tagged. Dust settles into a deep texture and slides off a gentle one. Brick/stone in small areas,
// a weather-side arrow, "ask your engineer".
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, H, O, ctx } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S4_2'), s3 = S('S4_3'), s4 = S('S4_4'), s5 = S('S4_5'), s6 = S('S4_6'), s7 = S('S4_7');
  const tTen = w('S4_1', 'ten'), tUpkeep = w('S4_1', 'upkeep'), tRepaint = w('S4_2', 'repaint'), tStreak = w('S4_3', 'streaks'), tDrip = w('S4_3', 'drip'), tSloped = w('S4_3', 'sloped');
  const tDust = w('S4_4', 'dust'), tGentle = w('S4_4', 'gentle'), tWash = w('S4_5', 'wash'), tSealed = w('S4_5', 'sealed'), tRain = w('S4_6', 'rain');
  const C = B.cams; const sw = (fx, s, yaw = -0.42) => ({ s, yaw, pitch: 1.12, tx: 1180, ty: 560, fx, fy: -0.6, fz: 4.2 });
  const keys = [HOLD(from + 0.6, Object.assign({}, C.board, { s: 44 })), HOLD(s2 - 0.4, Object.assign({}, C.board, { s: 47, yaw: -0.36 })),
    HOLD(s2 + 0.9, sw(11.5, 32)), HOLD(s3 - 0.4, sw(11.5, 33, -0.38)),
    HOLD(s3 + 0.9, Object.assign({}, C.wide, { s: 24, fx: 19, yaw: -0.48 })), HOLD(s4 - 0.4, Object.assign({}, C.wide, { s: 25, fx: 19, yaw: -0.52 })),
    HOLD(s4 + 0.9, sw(8, 42, -0.4)), HOLD(s5 - 0.4, sw(8, 44, -0.44)), HOLD(s5 + 0.9, sw(16.5, 34, -0.36)), HOLD(s6 - 0.4, sw(16.5, 35, -0.4)),
    HOLD(s6 + 0.9, Object.assign({}, C.wide, { s: 21, yaw: -0.62 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 22, yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    B.boards.flip.set(P(t, from + 0.5, from + 1.4) * (1 - P(t, s2 - 0.2, s2 + 0.5)), 0, P(t, tTen - 0.1, tTen + 0.9));
    const swA = P(t, s2 - 0.1, s2 + 1.0) * (1 - P(t, s3 - 0.2, s3 + 0.5)) + P(t, s4 - 0.3, s4 + 0.6) * (1 - P(t, s6 - 0.2, s6 + 0.5));
    const deep = P(t, s4 - 0.3, s4) * (1 - P(t, s5 - 0.3, s5)); B.finishes.set(swA, [1 - deep, 1, t > s4 - 0.3 && t < s5 - 0.2 ? 0.0001 : 1, deep]);
    B.finishes.dust(t, P(t, tDust - 0.3, tDust + 0.3) * (1 - P(t, s5 - 0.4, s5)));
    const wet = U.win(t, s3 + 0.4, s4 - 0.1, 0.6); env.rain(wet * 0.8 + U.win(t, tRain - 0.3, s7, 0.5) * 0.6);
    if (t > s3 - 0.3 && t < s4) { const c = H.chajjas.g[1]; c.visible = false; }
    env.roWall.wall.set(t, P(t, tStreak - 0.5, tStreak + 0.2) * (1 - P(t, s4 - 0.5, s4)));
    env.roDrip.drip.set(t, P(t, tDrip - 0.3, tDrip + 0.3) * (1 - P(t, s4 - 0.5, s4)));
    B.stone.set(P(t, s5 - 0.2, s5 + 0.8));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 4, 'Low-upkeep finishes', from + 0.4);
    say(env, win(env, t, from + 3.8, s2) * f, 'THINK ABOUT UPKEEP', 'not just the first bill');
    chip(env, 'painted plaster', [4.5, -0.6, 7.6], win(env, t, s2 + 0.6, s3) * f, ORANGE, -10, 22);
    chip(env, 'gentle texture', [11.5, -0.6, 7.6], win(env, t, s2 + 1.0, s3) * f, '#4A5F7A', -10, 22);
    chip(env, 'brick / stone', [18.5, -0.6, 7.6], win(env, t, s2 + 1.4, s3) * f, '#4A5F7A', -10, 22);
    say(env, win(env, t, s2 + 0.2, s3) * f, 'PLAIN PLASTER + PAINT', 'simple, easy to repaint');
    say(env, win(env, t, s3 + 0.2, s4) * f, 'WEAK POINTS', 'rain streaks and damp', 'sunshades + sloped top help', { kc: '#FF8A7A' });
    chip(env, 'no sunshade: streaks', [24.75, 3, 5], win(env, t, tStreak + 0.2, s4 - 0.1) * f, RED);
    chip(env, 'drip edge throws water clear', [18.25, 0.5, 22], win(env, t, tDrip + 0.2, s4 - 0.1) * f, TEAL, -10, 22);
    chip(env, 'sloped parapet top', [20, 4.5, 26.6], win(env, t, tSloped, s4 - 0.1) * f, TEAL, -14, 22);
    say(env, win(env, t, s4 + 0.2, s5) * f, 'TEXTURED FINISHES', 'keep them gentle', 'dust collects in deep ones');
    chip(env, 'deep: dust stays', [4.5, -0.6, 7.6], win(env, t, tDust + 0.4, s5 - 0.1) * f, RED, -10, 22);
    chip(env, 'gentle: dust slides off', [11.5, -0.6, 7.6], win(env, t, tGentle, s5 - 0.1) * f, TEAL, -10, 22);
    say(env, win(env, t, s5 + 0.2, s6) * f, 'STONE OR BRICK', 'small areas, occasional wash', 'if fixed and sealed properly');
    chip(env, 'fixed + sealed properly', [18.5, -0.6, 7.6], win(env, t, tSealed - 0.2, s6 - 0.1) * f, TEAL, -10, 22);
    say(env, win(env, t, s6 + 0.2, to) * f, 'HIGH-CARE FINISHES', 'away from the rain + dust side', 'ask your engineer for your town');
    const ra = win(env, t, tRain, to) * f; if (ra > 0.01) { const a = env.scr(-6, 6, 22), b = env.scr(1, 6, 14); ctx.save(); ctx.globalAlpha *= ra; ctx.strokeStyle = '#8FB3DA'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.setLineDash([18, 14]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); chip(env, 'weather side', [-6, 6, 22], ra, '#4A5F7A', -24, 22); }
  }
  return { from, to, keys, update, draw, words: ['upkeep', 'plaster', 'streaks', 'drip', 'gentle', 'sealed', 'engineer'] };
}
