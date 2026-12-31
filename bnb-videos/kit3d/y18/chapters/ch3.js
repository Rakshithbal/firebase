// Y18 chapter 3 — Colour (S3_1–S3_8). Four colour patches fall away to one main colour; the terracotta band/frames are the one accent.
// Light walls show the sunshade shadows; a dark stair wall glows hot (red) in strong sun. Proportions: a tall narrow massing gets a horizontal band
// (looks wider), a low wide one a vertical strip at the stair (looks taller) — paint only. Then a 3D board: exterior paint + good preparation.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, H, O, ctx } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S3_2'), s3 = S('S3_3'), s4 = S('S3_4'), s5 = S('S3_5'), s6 = S('S3_6'), s7 = S('S3_7'), s8 = S('S3_8');
  const tMain = w('S3_2', 'main'), tAccent = w('S3_2', 'accent'), tShadow = w('S3_4', 'shadows'), tDark = w('S3_5', 'dark'), tHeat = w('S3_5', 'heat'), tSmall = w('S3_5', 'small');
  const tHband = w('S3_6', 'band'), tWider = w('S3_6', 'wider'), tStrip = w('S3_7', 'strip'), tTaller = w('S3_7', 'taller'), tPaint = w('S3_7', 'paint');
  const C = B.cams; const mass = { s: 23, yaw: -0.3, pitch: 1.08, tx: 1180, ty: 640, fx: 16, fy: 12, fz: 10 };
  const keys = [HOLD(from + 0.5, Object.assign({}, C.front, { s: 25 })), HOLD(s2 - 0.3, Object.assign({}, C.front, { s: 26 })), HOLD(s2 + 0.9, Object.assign({}, C.wide, { s: 23, yaw: -0.5 })), HOLD(s4 - 0.3, Object.assign({}, C.wide, { s: 24, yaw: -0.46 })),
    HOLD(s4 + 0.9, { s: 33, yaw: -0.45, pitch: 1.08, tx: 1150, ty: 560, fx: 21.5, fy: 3, fz: 16 }), HOLD(s5 - 0.3, { s: 34, yaw: -0.5, pitch: 1.08, tx: 1150, ty: 560, fx: 21.5, fy: 3, fz: 16 }),
    HOLD(s5 + 0.9, Object.assign({}, C.stair, { s: 30, fz: 13, yaw: -0.55 })), HOLD(s6 - 0.3, Object.assign({}, C.stair, { s: 31, fz: 13, yaw: -0.6 })),
    HOLD(s6 + 1.0, mass), HOLD(s8 - 0.4, Object.assign({}, mass, { s: 24, yaw: -0.36 })), HOLD(s8 + 0.9, C.board), HOLD(to + 0.4, Object.assign({}, C.board, { s: 46 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    B.colours.set(P(t, from + 0.2, from + 1.6), P(t, tMain - 0.3, tMain + 1.2));
    B.darkWall.set(P(t, tDark - 0.4, tDark + 0.4) * (1 - P(t, s6 - 0.3, s6 + 0.3)), P(t, tHeat - 0.3, tHeat + 0.8));
    const m = P(t, s6 - 0.2, s6 + 0.8) * (1 - P(t, s8 - 0.3, s8 + 0.5)); B.massing.set(m, P(t, tHband - 0.4, tHband + 0.6), P(t, tStrip - 0.4, tStrip + 0.6));
    H.root.scale.set(1, Math.max(0.001, 1 - U.easeOut(m)), 1); H.root.visible = m < 0.995;
    B.boards.paint.set(P(t, s8 + 0.1, s8 + 1.0));
  }
  function arrows(t, p0, p1, a, col) { if (a <= 0.01) return; const A = env.scr(...p0), Bp = env.scr(...p1); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bp[0], Bp[1]); ctx.stroke(); [[A, Bp], [Bp, A]].forEach(([q, r]) => { const an = Math.atan2(r[1] - q[1], r[0] - q[0]); ctx.beginPath(); ctx.moveTo(r[0], r[1]); ctx.lineTo(r[0] - 22 * Math.cos(an - 0.45), r[1] - 22 * Math.sin(an - 0.45)); ctx.lineTo(r[0] - 22 * Math.cos(an + 0.45), r[1] - 22 * Math.sin(an + 0.45)); ctx.fill(); }); ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 3, 'Colour', from + 0.4);
    say(env, win(env, t, from + 3.8, s2) * f, 'COLOUR', 'The simplest change', 'same house, new look');
    say(env, win(env, t, s2 + 0.2, s4) * f, 'TWO COLOURS', 'One main + one accent', 'calmer than four');
    chip(env, 'main colour', [21.5, 4, 5], win(env, t, tMain + 0.8, s4 - 0.1) * f, '#4A5F7A');
    chip(env, 'accent', [6, 1.2, 12.6], win(env, t, tAccent, s4 - 0.1) * f, ORANGE, -14);
    say(env, win(env, t, s4 + 0.2, s5) * f, 'LIGHTER MAIN WALLS', 'help in strong sun', 'and show off the shadows');
    chip(env, 'sunshade shadow', [18.25, 4.6, 17.6], win(env, t, tShadow, s5 - 0.1) * f, TEAL);
    say(env, win(env, t, s5 + 0.2, s6) * f, 'VERY DARK COLOURS', 'can fade faster, take in heat', 'use them in small areas', { kc: '#FF8A7A' });
    chip(env, 'hot in strong sun', [5.5, 3, 18], win(env, t, tHeat, s6 - 0.1) * f, RED);
    chip(env, 'small areas only', [5.5, 3, 8], win(env, t, tSmall, s6 - 0.1) * f, ORANGE);
    say(env, win(env, t, s6 + 0.3, s8) * f, 'PROPORTIONS', 'No walls change, only paint');
    arrows(t, [1.5, 7, 13.5], [13.5, 7, 13.5], win(env, t, tWider - 0.2, s7) * f, ORANGE);
    chip(env, 'looks wider', [7.5, 7, 28.5], win(env, t, tWider - 0.2, s7) * f, ORANGE);
    arrows(t, [16.1, 7, 0.5], [16.1, 7, 14.5], win(env, t, tTaller - 0.2, s8) * f, ORANGE);
    chip(env, 'looks taller', [22, 7, 14.5], win(env, t, tTaller - 0.2, s8) * f, ORANGE);
    chip(env, 'only paint', [22, 7, 1.2], win(env, t, tPaint, s8) * f, TEAL, 24);
  }
  return { from, to, keys, update, draw, words: ['colour', 'accent', 'lighter', 'dark', 'band', 'strip', 'paint'] };
}
