// Y30 chapter 5 — Budget (S5_1–S5_6). Four 3D stacks rise in order on the road-side strip with orange numbers: 1 protect (teal pieces),
// 2 one feature, 3 hide clutter, 4 decoration (faded). Teal chips mark what each one means on the house. A 3D "planned with the house /
// added later" board flips (no numbers). Last line: a dark-glass card points to the Y18 low-budget elevation video.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, O, ctx } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S5_2'), s3 = S('S5_3'), s4 = S('S5_4'), s5 = S('S5_5'), s6 = S('S5_6');
  const tProt = w('S5_2', 'protects'), tShades = w('S5_2', 'sunshades'), tWest = w('S5_2', 'westside'), tDrip = w('S5_2', 'drip'), tWp = w('S5_2', 'waterproofing');
  const tFeat = w('S5_3', 'feature'), tWell = w('S5_3', 'well'), tHide = w('S5_4', 'hiding'), tPlanned = w('S5_4', 'planned'), tLater = w('S5_4', 'later'), tDeco = w('S5_5', 'decoration'), tFin = w('S5_5', 'finished');
  const C = B.cams; const stk = C.stacks;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 23 })), HOLD(s2 - 0.4, Object.assign({}, C.wide, { s: 23, fz: 11, fy: 3, yaw: -0.24 })), HOLD(s3 - 0.3, Object.assign({}, C.wide, { s: 23.5, fz: 11, fy: 3, yaw: -0.3 })),
    HOLD(s3 + 0.9, Object.assign({}, stk)), HOLD(tPlanned - 0.4, Object.assign({}, stk, { yaw: -0.26 })),
    HOLD(tPlanned + 0.8, Object.assign({}, stk, { s: 40, fx: 24.5, fy: -1.5, fz: 4.4, yaw: -0.34, tx: 1150 })), HOLD(s5 - 0.3, Object.assign({}, stk, { s: 41, fx: 24.5, fy: -1.5, fz: 4.4, yaw: -0.4, tx: 1150 })),
    HOLD(s5 + 0.9, Object.assign({}, stk, { s: 33 })), HOLD(to + 0.4, Object.assign({}, stk, { s: 33.5, yaw: -0.28 }))];
  const inWin = (t) => t >= from && t < to;
  const T0 = [tProt - 0.3, tFeat - 0.3, tHide - 0.3, tDeco - 0.3];
  function update(t) {
    if (!inWin(t)) return; const out = 1 - P(t, to - 0.6, to);
    B.stacks.forEach((st, i) => st.set(P(t, T0[i], T0[i] + 1.4) * out));
    B.boards.flip.set(P(t, tPlanned - 0.6, tPlanned + 0.4) * (1 - P(t, s5 + 0.2, s5 + 1.0)), 0, P(t, tLater - 0.3, tLater + 0.6));
    env.fs({ fixGlow: U.win(t, tDrip - 0.2, s3, 0.4) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 5, 'Budget', from + 0.4);
    say(env, win(env, t, from + 3.6, s2) * f, 'A SMALL BUDGET', 'needs priorities', 'not a big spend');
    say(env, win(env, t, s2 + 0.2, s3) * f, 'FIRST', 'What protects the house', 'shade \u00B7 drip edges \u00B7 parapet waterproofing', { kc: '#9FE3D6' });
    chip(env, 'sunshades', [13.2, 3.2, 21.4], win(env, t, tShades + 0.2, s3) * f, TEAL, -14, 20);
    chip(env, 'west-side fins', [16.4, 2.4, 16], win(env, t, tWest + 0.2, s3) * f, TEAL, 0, 20);
    chip(env, 'drip edge', [19.2, 2.8, 20.6], win(env, t, tDrip + 0.2, s3) * f, TEAL, -14, 20);
    chip(env, 'parapet', [11, 4.6, 27.6], win(env, t, tWp + 0.2, s3) * f, TEAL, -14, 20);
    say(env, win(env, t, s3 + 0.2, s4) * f, 'NEXT', 'The one feature', 'frame, screen or entrance');
    ['protect', 'one feature', 'hide clutter', 'decoration'].forEach((s0, i) => chip(env, s0, [2.9 + i * 5.7, -1.7, [4, 1, 3, 1][i] * 1.2 + 4.6], win(env, t, T0[i] + 1.0, to - 0.3) * f * (i === 3 ? 0.75 : 1), i === 3 ? '#7D8696' : (i === 0 ? TEAL : ORANGE), -10, 22));
    say(env, win(env, t, s4 + 0.2, s5) * f, 'THEN', 'Hide the clutter', 'cheaper when planned in');
    say(env, win(env, t, s5 + 0.2, s6) * f, 'DECORATION LAST', 'clean \u00B7 shaded \u00B7 well proportioned', 'already looks finished');
    const ya = win(env, t, s6 + 0.1, to) * f;
    if (ya > 0.01) { env.card(70, 300, 620, 196, ya); O.text('WATCH NEXT', 110, 344, 22, '#FFB37E', 800, 'left', ya, 'Inter', 5);
      O.text('Low budget elevation ideas', 110, 400, 46, env.INK, 700, 'left', ya, 'Cormorant'); O.text('more budget ideas for the front', 110, 452, 34, '#E9DED3', 700, 'left', ya, 'Cormorant');
      ctx.save(); ctx.globalAlpha *= ya; ctx.fillStyle = '#EF4B06'; ctx.beginPath(); ctx.moveTo(636, 380); ctx.lineTo(636, 420); ctx.lineTo(662, 400); ctx.fill(); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['priorities', 'protects', 'feature', 'clutter', 'decoration', 'budget'] };
}
