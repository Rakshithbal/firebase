// Y62 chapter 5 — Test and record (S5_1–S5_6). The first-floor bath wall is still open with its pipes, a tile stack waits (S5_1); a pressure gauge
// (dial with NO numbers) attaches to the cold riser and its needle rises (S5_2); it holds; a drip at a joint (red), fixed, the gauge holds again
// (teal); only then the tiles slide over the wall (S5_3). A phone card photographs the wall with a tape in frame (S5_4), a photo folder fills:
// bathroom · kitchen · terrace (S5_5). A delivered pipe bundle with printed blank blocks is checked against a blank order card (S5_6).
// [VERIFY: pressure testing before closing walls and how it's done (no test pressure or duration); pipe markings to check at delivery — plumber / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.at;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), test: w('S5_1', 'test'), s2: tl.start('S5_2'), fill: w('S5_2', 'fill'), gauge: w('S5_2', 'gauge'), open: w('S5_2', 'open'), s3: tl.start('S5_3'), watch: w('S5_3', 'watch'),
    drips: w('S5_3', 'drips'), holds: w('S5_3', 'holds'), closed: w('S5_3', 'closed'), s4: tl.start('S5_4'), photos: w('S5_4', 'photos'), tape: w('S5_4', 'tape'), room: w('S5_4', 'room'),
    s5: tl.start('S5_5'), drills: w('S5_5', 'drills'), run: w('S5_5', 'run'), s6: tl.start('S5_6'), arrive: w('S5_6', 'arrive'), printed: w('S5_6', 'printed'), match: w('S5_6', 'match'), agreed: w('S5_6', 'agreed') };
  const keys = [HOLD(from + 0.6, cam(K.bath, { s: 58, yaw: -0.15 })), HOLD(B.gauge - 0.3, cam(K.bath, { s: 86, fx: 20.6, fz: A.FL2 + 2.8, yaw: -0.05, tx: 1200 })),
    HOLD(B.drips - 0.3, cam(K.bath, { s: 80, fx: 22.6, fz: A.FL2 + 3.4, yaw: 0.05, tx: 1200 })), HOLD(B.closed - 0.4, cam(K.bath, { s: 56, yaw: -0.1 })),
    HOLD(B.s4 + 0.2, cam(K.board, { fx: 12.6, s: 66, fz: 3.2, yaw: -0.1 })), HOLD(B.s5 + 0.1, cam(K.board, { fx: 15.2, s: 56, fz: 3.0, yaw: -0.02 })),
    HOLD(B.s6 + 0.2, cam(K.board, { fx: 12.6, fy: 13.6, s: 56, fz: 2.0, yaw: -0.12 })), HOLD(to + 0.5, cam(K.board, { fx: 13, fy: 13.6, s: 58, fz: 2.0, yaw: 0.0 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.lines.all(1);
    const drip = P(t, B.drips - 0.2, B.drips + 0.2) * (1 - P(t, B.holds - 0.8, B.holds - 0.4));
    const nd = P(t, B.fill, B.gauge + 1.2) * (1 - 0.35 * drip);
    C.gauge.set(P(t, B.gauge - 0.4, B.gauge + 0.2) * (1 - P(t, B.closed - 0.2, B.closed + 0.2)), nd, drip, t);
    C.tiles.set(P(t, from, from + 0.6) * (1 - P(t, B.closed, B.closed + 1.0)) * (1 - P(t, B.s4 + 0.5, B.s4 + 1)) + 0, P(t, B.closed, B.closed + 1.4));
    C.phone.set(P(t, B.s4 - 0.1, B.s4 + 0.6) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.2))); C.phone.redraw('p' + Math.round(U.bump(t, B.photos + 0.5, 0.12) * 8), U.bump(t, B.photos + 0.5, 0.12));
    C.folder.set(P(t, B.s5 - 0.2, B.s5 + 0.5) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.2))); const fa = P(t, B.s5 + 0.3, B.s5 + 0.9), fb = P(t, B.s5 + 0.9, B.s5 + 1.5), fc = P(t, B.s5 + 1.5, B.s5 + 2.1);
    C.folder.redraw('f' + Math.round(fa * 6) + Math.round(fb * 6) + Math.round(fc * 6), fa, fb, fc);
    C.bundle.set(P(t, B.s6 - 0.1, B.s6 + 0.7)); C.order.set(P(t, B.s6 + 0.2, B.s6 + 0.9)); const k = 4 * P(t, B.match - 0.2, B.agreed + 0.3); C.order.redraw('o' + Math.round(k * 4), k);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Test and record', from + 0.4);
    note(env, P(t, B.s1 + 0.6, B.s1 + 1.0) * (1 - P(t, B.s2 - 0.3, B.s2)), 'BEFORE TILES OR PLASTER', [['test the lines', BRAND.orange, P(t, B.test - 0.3, B.test)]], { w: 580 });
    chip(env, 'tiles wait', C.tiles.wallAt.map((v, i) => (i === 1 ? A.HY0 + 2.9 : i === 0 ? 18.2 : A.FL2 + 1.2)), P(t, B.s1 + 0.6, B.s1 + 1.0) * (1 - P(t, B.s2 + 1.0, B.s2 + 1.4)), '#4A5F7A', 30, 22);
    note(env, P(t, B.s2 + 0.2, B.s2 + 0.6) * (1 - P(t, B.s3 - 0.3, B.s3)), 'PRESSURE TEST WITH A GAUGE', [['while every joint is open to see', INK, P(t, B.open - 0.4, B.open)]], { w: 680 });
    chip(env, 'gauge', C.gauge.at, P(t, B.gauge, B.gauge + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 30, 24);
    chip(env, 'drip → fix it', C.gauge.jointAt, P(t, B.drips, B.drips + 0.3) * (1 - P(t, B.holds - 0.6, B.holds - 0.3)), RED, 40, 24);
    chip(env, 'it holds', C.gauge.at, P(t, B.holds - 0.1, B.holds + 0.3) * (1 - P(t, B.closed - 0.3, B.closed)), TEAL, 30, 26);
    note(env, P(t, B.watch - 0.3, B.watch + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WATCH THE GAUGE', [['check each joint for drips', INK], ['close the walls only when it holds', TEAL, P(t, B.holds - 0.3, B.holds)]], { w: 680, sub: 'test pressure + how long: your plumber / engineer' });
    note(env, P(t, B.photos - 0.3, B.photos + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'PHOTOGRAPH EVERY WALL', [['with a tape in the frame', INK, P(t, B.tape - 0.3, B.tape)], ['room by room', INK, P(t, B.room - 0.3, B.room)]], { w: 620 });
    note(env, P(t, B.s5 + 0.1, B.s5 + 0.5) * (1 - P(t, B.s6 - 0.3, B.s6)), 'YEARS LATER', [['you know where the pipes run', TEAL, P(t, B.run - 0.4, B.run)]], { w: 620 });
    chip(env, 'type printed along the pipe', C.bundle.at, P(t, B.printed - 0.2, B.printed + 0.2) * f, '#2F5F92', 20, 24);
    note(env, P(t, B.s6 + 0.2, B.s6 + 0.6) * f, 'CHECK WHAT ARRIVES', [['match it with what was agreed', TEAL, P(t, B.match - 0.3, B.match)]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['test', 'gauge', 'open', 'drips', 'holds', 'closed', 'photos', 'photograph', 'tape', 'pipes', 'printed', 'agreed'] };
};
