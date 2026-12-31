// Y21 chapter 2 — Depth and design (S2_1–S2_7). A measuring rod drops into pit A with a blank tag "[from your drawing]"; "depends on soil ·
// floors · column load · your engineer's drawing"; one-floor vs two-floor house with different footings; a dashed ghost floor over house A and its
// footing glows orange ("say so now"); on site the footing shrinks in red ("because it's enough"), then snaps back to the drawing in teal as the
// rolled drawing unrolls; "change → engineer's approval, in writing"; the empty pit before the pour: firm · level · clean (engineer helmet).
// [VERIFY: factors that decide footing depth and size; designing for a future floor — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { depth: w('S2_1', 'depth'), every: w('S2_1', 'everyone'), much: w('S2_1', 'much'), s2: tl.start('S2_2'), soil: w('S2_2', 'soil'), floors: w('S2_2', 'floors'), load: w('S2_2', 'load'), drawing: w('S2_2', "engineer's"),
    s3: tl.start('S2_3'), one: w('S2_3', 'onefloor'), diff: w('S2_3', 'different'), s4: tl.start('S2_4'), add: w('S2_4', 'add'), now: w('S2_4', 'now'), two: w('S2_4', 'two'),
    s5: tl.start('S2_5'), smaller: w('S2_5', 'smaller'), shallower: w('S2_5', 'shallower'), enough: w('S2_5', "enough"), s6: tl.start('S2_6'), match: w('S2_6', 'match'), change: w('S2_6', 'change'), writing: w('S2_6', 'writing'),
    s7: tl.start('S2_7'), see: w('S2_7', 'see'), firm: w('S2_7', 'firm'), level: w('S2_7', 'level'), clean: w('S2_7', 'clean') };
  const keys = [HOLD(from + 0.6, cam(K.pitA, { s: 50, yaw: -0.4, fz: 3 })), HOLD(B.every - 0.2, cam(K.pitA, { s: 46, yaw: -0.2, fz: 3.4 })),
    HOLD(B.s2 + 0.3, cam(K.front, { s: 26, yaw: 0.05 })), HOLD(B.s3 + 0.2, cam(K.houses, { s: 16, yaw: -0.15, fz: 7, fy: 10 })),
    HOLD(B.add - 0.3, cam(K.houses, { s: 15, yaw: -0.4, fx: 10, fz: 9, fy: 10 })), HOLD(B.now + 0.3, cam(K.blockA, { s: 34, yaw: -0.35, fz: 4.5 })),
    HOLD(B.s5 + 0.2, cam(K.pitA, { s: 56 })), HOLD(B.s6 + 0.2, cam(K.pitA, { s: 40, fx: 10.4, fy: 3.4, fz: 2.0, yaw: -0.1 })),
    HOLD(B.s7 + 0.2, cam(K.pitAc, { s: 64, fz: 0.8, yaw: -0.3, pitch: 0.95 })), HOLD(to + 0.5, cam(K.pitAc, { s: 60, fz: 0.8, yaw: -0.1, pitch: 0.95 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    C.rod.set(P(t, B.depth - 0.3, B.depth + 0.7) * (1 - P(t, B.s2 + 2, B.s2 + 2.6)));
    C.houses.ghost(P(t, B.add - 0.3, B.add + 0.6) * (1 - P(t, B.s5 - 0.6, B.s5 - 0.1)));
    const glow = P(t, B.now - 0.3, B.now + 0.3) * (1 - P(t, B.s5 - 0.6, B.s5 - 0.1));
    const shr = P(t, B.smaller - 0.2, B.shallower + 0.3) * (1 - P(t, B.match - 0.2, B.match + 0.4)); const back = P(t, B.match - 0.2, B.match + 0.4) * (1 - P(t, B.s7 - 0.8, B.s7 - 0.2));
    const empty = P(t, B.s7 - 0.4, B.s7 + 0.4);   // the pit before the pour: footing + column out (base concrete stays)
    if (glow > 0.01) C.footA.set(1, 1, 'orange', glow); else if (shr > 0.01) C.footA.set(1, 1 - 0.3 * shr, 'red', shr); else if (back > 0.01) C.footA.set(1, 1, 'teal', back); else C.footA.set(1 - empty);
    C.column.set(1 - empty); C.drawing.set(P(t, B.match - 0.5, B.match + 0.3) * (1 - P(t, B.s7 - 0.5, B.s7)), P(t, B.match - 0.2, B.match + 0.7));
    C.helmet.set(P(t, B.see - 0.5, B.see + 0.3) * f, 11.4, 2.0);
    env.counter(2, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Guessing the depth and design', from + 0.4);
    chip(env, '"everyone here digs this much"', [7, 4.2, 8.6], P(t, B.every - 0.2, B.every + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)), '#4A5F7A', 0, 24);
    const a2 = P(t, B.soil - 0.5, B.soil - 0.1) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'DEPTH & FOOTING SIZE DEPEND ON', [['soil · floors · column load', INK], ["your engineer's drawing", BRAND.orange, P(t, B.drawing - 0.4, B.drawing)]]);
    const a3 = P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.add - 0.5, B.add - 0.2));
    chip(env, 'one floor', C.houses.A, a3, '#2F5F92', 20, 24); chip(env, 'two floors', C.houses.B, a3, '#2F5F92', 20, 24);
    chip(env, 'different footings', [15, 4, 0.6], P(t, B.diff - 0.3, B.diff + 0.1) * (1 - P(t, B.add - 0.5, B.add - 0.2)), '#2F5F92', 0, 24);
    chip(env, 'a floor later?', [7.6, 19.5, 26.2], P(t, B.add, B.add + 0.4) * (1 - P(t, B.now + 0.1, B.now + 0.4)), BRAND.orange, 0, 24);
    const a4 = P(t, B.now - 0.4, B.now) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'PLANNING A FLOOR LATER?', [['tell your engineer now', BRAND.orange], ['designed for one may not carry two', INK, P(t, B.two - 0.5, B.two)]]);
    chip(env, '"because it\'s enough"', C.footA.top, P(t, B.enough - 0.4, B.enough) * (1 - P(t, B.s6 - 0.3, B.s6)), RED, 70, 24);
    chip(env, 'smaller · shallower', C.footA.front, P(t, B.smaller - 0.2, B.smaller + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)), RED, -40, 24);
    chip(env, 'as drawn', C.footA.front, P(t, B.match - 0.1, B.match + 0.3) * (1 - P(t, B.s7 - 0.6, B.s7 - 0.2)), TEAL, -40, 24);
    const a6 = P(t, B.change - 0.4, B.change) * (1 - P(t, B.s7 - 0.3, B.s7));
    note(env, a6, 'ANY CHANGE', [["needs your engineer's approval", INK], ['in writing', TEAL, P(t, B.writing - 0.4, B.writing)]]);
    const a7 = P(t, B.see - 0.4, B.see) * f;
    note(env, a7, 'BEFORE THE CONCRETE GOES IN', [['let your engineer see the pit', BRAND.orange]]);
    [['firm', B.firm, [4.4, 6.5, 0.3]], ['level', B.level, [6.75, 9.3, 0.3]], ['clean', B.clean, [9.2, 6.5, 0.3]]].forEach(([s, t0, at], i) => chip(env, '\u2713 ' + s, at, P(t, t0 - 0.1, t0 + 0.3) * f, TEAL, -30 - 40 * (i % 2), 26));
  }
  return { from, to, keys, update, draw, words: ['depth', 'floors', "engineer's", 'different', 'later', 'smaller', 'shallower', 'match', 'writing', 'firm', 'level', 'clean'] };
};
