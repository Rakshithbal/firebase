// Y35 chapter 4 — Application (S4_1–S4_6). A sample block (a floor with an upstand = a corner) rises on the tile; the layers stack in order
// with short tags: prepared surface · corners first (teal fillet) · coat · coat · protection (screed) — no numbers on any tag (S4_1–S4_4);
// the applicator board: three questions light up (type & system? · how many coats? · what protects it?) and a teal "IN WRITING" stamp (S4_5);
// "experience with that type" + a link card to the waterproofing mistakes video (S4_6).
// [VERIFY: general application sequence; coats and gaps as per the maker; protection layers — engineer]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD, ctx, O } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), works: w('S4_1', 'works'), prep: w('S4_2', 'prepared'), corners: w('S4_2', 'corners'), s3: tl.start('S4_3'), coats: w('S4_3', 'coats'), gap: w('S4_3', 'gap'),
    s4: tl.start('S4_4'), screed: w('S4_4', 'screed'), feet: w('S4_4', 'feet'), s5: tl.start('S4_5'), type: w('S4_5', 'type'), coats5: w('S4_5', 'coats'), protect: w('S4_5', 'protect'), writing: w('S4_5', 'writing'),
    s6: tl.start('S4_6'), product: w('S4_6', 'product'), mistakes: w('S4_6', 'mistakes') };
  const keys = [HOLD(from + 0.6, cam(K.sample, { s: 80, yaw: -0.35 })), HOLD(B.prep - 0.2, cam(K.sample, { s: 92, yaw: -0.22 })), HOLD(B.s3 + 0.2, cam(K.sample, { s: 98, yaw: 0.1, pitch: 1.05 })),
    HOLD(B.s4 + 0.3, cam(K.sample, { s: 88, yaw: -0.4, pitch: 1.0 })), HOLD(B.s5 + 0.2, cam(K.board, { s: 74, fx: 14.6, fy: 1.6, fz: 3.0, yaw: -0.2 })), HOLD(B.writing - 0.3, cam(K.board, { s: 82, fx: 14.6, fy: 1.6, fz: 2.8, yaw: -0.05 })),
    HOLD(B.s6 + 0.3, cam(K.front, { s: 24, yaw: -0.25, fx: 17, fy: 6 })), HOLD(to + 0.5, cam(K.front, { s: 23, yaw: -0.15, fx: 17, fy: 6 }))];
  const inWin = (t) => t >= from && t < to;
  const ks = (t) => [P(t, B.prep - 0.2, B.prep + 0.8), P(t, B.corners - 0.2, B.corners + 0.5), P(t, B.coats - 0.2, B.coats + 0.8), P(t, B.gap - 0.2, B.gap + 0.8), P(t, B.screed - 0.3, B.screed + 0.8)];
  function update(t) {
    if (!inWin(t)) return;
    C.sample.set(P(t, from + 0.4, from + 1.2) * (1 - P(t, B.s5 - 0.6, B.s5)), ks(t));
    const n = P(t, B.type - 0.2, B.type + 0.3) + P(t, B.coats5 - 0.2, B.coats5 + 0.3) + P(t, B.protect - 0.2, B.protect + 0.3), st = P(t, B.writing - 0.1, B.writing + 0.3);
    C.questions.set(P(t, B.s5 - 0.4, B.s5 + 0.4) * (1 - P(t, to - 0.5, to))); C.questions.redraw('q' + Math.round(n * 10) + '|' + Math.round(st * 10), n, st);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Application', from + 0.4);
    note(env, P(t, B.works - 0.6, B.works - 0.2) * (1 - P(t, B.prep - 0.3, B.prep)), 'WHATEVER THE TYPE', [['how it is applied decides', INK], ['whether it works', BRAND.orange]]);
    const lab = ['prepared surface', 'corners first', 'coat', 'coat', 'protection'], end = B.s5 - 0.6;
    const tw = [B.prep, B.corners, B.coats, B.gap, B.screed]; lab.forEach((s, i) => chip(env, s, C.sample.tag(i), P(t, tw[i], tw[i] + 0.4) * (1 - P(t, end - 0.3, end)) * (i < 4 ? 1 - P(t, tw[i + 1] + 1.2, tw[i + 1] + 1.6) : 1), i === 1 ? TEAL : '#2F5F92', 30, 24));
    note(env, P(t, B.s3 + 0.2, B.s3 + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4)), 'COATS · THICKNESS · GAPS', [['as the maker asks', INK]], { sub: '[no fixed numbers here: check the maker’s sheet]' });
    note(env, P(t, B.feet - 0.6, B.feet - 0.2) * (1 - P(t, B.s5 - 0.4, B.s5)), 'MOST SYSTEMS NEED PROTECTING', [['a screed or tiles on top', TEAL], ['against feet, tools and sun', INK]]);
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * (1 - P(t, B.mistakes - 0.6, B.mistakes - 0.3)), 'THE APPLICATOR', [['experience with that type', TEAL], ['matters as much as the product', INK, P(t, B.product - 0.5, B.product)]], { w: 660 });
    const am = P(t, B.mistakes - 0.4, B.mistakes) * f; note(env, am, 'WATCH NEXT', [['Waterproofing mistakes', BRAND.orange]], { sub: 'the common shortcuts, and how to avoid them' });
    if (am > 0) { ctx.save(); ctx.globalAlpha *= am; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(600, 346, 26, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(592, 334); ctx.lineTo(592, 358); ctx.lineTo(612, 346); ctx.closePath(); ctx.fill(); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['applied', 'prepared', 'corners', 'coats', 'maker', 'protecting', 'screed', 'tiles', 'applicator', 'writing', 'mistakes'] };
};
