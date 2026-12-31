// Y20 chapter 5 — When to call an engineer (S5_1–S5_4). A checklist board rises and ticks build on the words (diagonal · horizontal · getting wider ·
// right through the wall · keeps coming back · doors jam / floor sinks). Then at the diagonal crack: a pencil marks both ends, writes the date, a phone
// frame (no logo) takes a photo (white flash); "weeks later" the crack runs past the mark in orange; red chip "no DIY structural repair".
// [VERIFY: warning-signs list — engineer]
import { W, chip, note, cross, TEAL, GREY, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { call: w('S5_1', 'engineer'), diag: w('S5_1', 'diagonal'), hor: w('S5_1', 'horizontal'), wider: w('S5_1', 'wider'), s2: tl.start('S5_2'), thr: w('S5_2', 'through'), back: w('S5_2', 'back'),
    jam: w('S5_2', 'jamming'), sink: w('S5_2', 'sinking'), s3: tl.start('S5_3'), mark: w('S5_3', 'mark'), ends: w('S5_3', 'ends'), date: w('S5_3', 'date'), photo: w('S5_3', 'photo'),
    s4: tl.start('S5_4'), moves: w('S5_4', 'moves'), know: w('S5_4', 'know'), str: w('S5_4', 'structural') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.checklist, { s: 70, yaw: -0.1 })), HOLD(B.diag, K.checklist), HOLD(B.sink + 0.4, Object.assign({}, K.checklist, { s: 108, yaw: -0.5 })),
    HOLD(B.s3 + 0.6, Object.assign({}, K.window, { s: 78, fx: 11.4, fz: 9, yaw: -0.25 })), HOLD(B.date + 0.2, Object.assign({}, K.window, { s: 80, fx: 11.6, fz: 9.2, yaw: -0.15 })), HOLD(B.photo, Object.assign({}, K.window, { s: 58, fx: 11.4, fy: 17.5, fz: 8.8, yaw: -0.3, pitch: 1.16 })),
    HOLD(B.s4 + 0.6, Object.assign({}, K.window, { s: 76, fx: 12.4, fz: 9.6, yaw: -0.2 })), HOLD(B.str - 0.2, Object.assign({}, K.window, { s: 76, fx: 12.4, fz: 9.6, yaw: -0.1 })), HOLD(to + 0.6, Object.assign({}, K.front, { s: 30, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  const TK = () => [B.diag, B.hor, B.wider, B.thr, B.back, B.jam];
  function update(t) {
    if (!inWin(t)) return;
    C.checklist.set(P(t, from + 0.2, from + 1.0) * (1 - P(t, B.s3 + 0.4, B.s3 + 1.0))); const n = TK().reduce((s, t0) => s + P(t, t0 - 0.1, t0 + 0.3), 0); C.checklist.redraw('n' + Math.round(n * 10), n);
    C.diagonal.set(t > B.s3 - 1 ? 1 : 0);
    C.pencil.set(P(t, B.mark - 0.6, B.mark - 0.2) * (1 - P(t, B.date + 0.5, B.date + 0.9)), t < B.ends ? C.marks.a : C.marks.b);
    C.marks.set(P(t, B.mark - 0.1, B.mark + 0.3), P(t, B.ends, B.ends + 0.4), P(t, B.date - 0.2, B.date + 0.3));
    C.phone.set(P(t, B.photo - 0.6, B.photo - 0.1) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)), Math.exp(-Math.pow((t - B.photo - 0.2) / 0.12, 2)));
    C.marks.ext(P(t, B.moves - 0.3, B.moves + 0.7));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'When to call an engineer', from + 0.4);
    const fl = Math.exp(-Math.pow((t - B.photo - 0.2) / 0.1, 2)); if (fl > 0.02) { ctx.save(); ctx.globalAlpha = 0.25 * fl; ctx.fillStyle = '#FFF6EC'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
    const a1 = P(t, B.mark - 0.5, B.mark - 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a1, 'MEANWHILE', [['mark both ends \u00B7 write the date', INK], ['take a photo', BRAND.orange, P(t, B.photo - 0.4, B.photo)]]);
    chip(env, 'mark', C.marks.a, P(t, B.mark, B.mark + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), '#2F5F92', -46, 20, -30);
    chip(env, 'mark', C.marks.b, P(t, B.ends, B.ends + 0.3) * (1 - P(t, B.moves - 0.5, B.moves - 0.2)), '#2F5F92', 50, 20, 20);
    chip(env, 'past the mark', C.marks.extAt, P(t, B.moves + 0.2, B.moves + 0.5) * (1 - P(t, B.str - 0.3, B.str)), BRAND.orange, 40, 24);
    const a2 = P(t, B.moves - 0.3, B.moves + 0.1) * (1 - P(t, B.str - 0.3, B.str));
    note(env, a2, 'IF IT MOVES PAST YOUR MARKS', [['tell your engineer', INK]]);
    const a3 = P(t, B.str - 0.3, B.str + 0.1) * f;
    if (a3 > 0.01) { note(env, a3, 'DON\u2019T', [['attempt structural repairs yourself', '#FFD2CA']], { kc: '#FF8A7A', w: 660 }); cross(ctx, 620, 346, a3, RED, 1.2); }
  }
  return { from, to, keys, update, draw, words: ['diagonal', 'horizontal', 'wider', 'mark', 'date', 'photo', 'moves', 'structural'] };
};
