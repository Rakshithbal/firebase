// Y48 chapter 4 — Unchecked delivery (S4_1–S4_7). A plain truck backs onto the site with bags; a SAMPLE delivery slip is signed at once (red) and the
// truck drives off; the unloaded stack is short, a broken tile lies by the boxes and the blank tag glows red. Rewind: the truck waits; the slip is read,
// a tally board counts bags and boxes one by one, the tag is checked against a SAMPLE order card; a torn bag flags red and is noted on the slip;
// a tape measure arcs over the sand heap ("ask your engineer how to check"); the slip is signed after the checks and a phone card photographs load + slip.
// [VERIFY: how to check sand/aggregate quantity and quality on delivery; what to look for in each material's condition — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), s2: tl.start('S4_2'), hurry: w('S4_2', 'hurry'), signs: w('S4_2', 'signs'), looking: w('S4_2', 'looking'), later: w('S4_2', 'later'), fewer: w('S4_2', 'fewer'), broken: w('S4_2', 'broken'), wrong: w('S4_2', 'wrong'), prove: w('S4_2', 'prove'),
    s3: tl.start('S4_3'), rule: w('S4_3', 'rule'), trust: w('S4_3', 'trust'), every: w('S4_3', 'every'),
    s4: tl.start('S4_4'), slip: w('S4_4', 'slip'), count: w('S4_4', 'count'), boxes: w('S4_4', 'boxes'), check: w('S4_4', 'check'), order: w('S4_4', 'order'),
    s5: tl.start('S4_5'), condition: w('S4_5', 'condition'), torn: w('S4_5', 'torn'), wet: w('S4_5', 'wet'),
    s6: tl.start('S4_6'), sand: w('S4_6', 'sand'), eng: w('S4_6', 'engineer'), eye: w('S4_6', 'eye'),
    s7: tl.start('S4_7'), write: w('S4_7', 'write'), sign: w('S4_7', 'sign'), photo: w('S4_7', 'photo'), together: w('S4_7', 'together') };
  const TRX = 11.5, TRY = 4.6, CX = 14, CY = 11.6, BX = 21.6, BY = 12.2;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.truck, { s: 45, yaw: -0.55 })), HOLD(B.s2 + 0.3, Object.assign({}, K.truck, { s: 46, fx: 14, fy: 11, yaw: -0.2 })),
    HOLD(B.later + 0.2, Object.assign({}, K.stacks, { s: 54, fx: 18, fy: 13, yaw: -0.3 })), HOLD(B.s3 + 0.4, Object.assign({}, K.truck, { s: 48, fx: 13, fy: 8, yaw: -0.45 })),
    HOLD(B.s4 + 0.3, Object.assign({}, K.papers, { s: 56, fx: 21, fy: 15, yaw: -0.3 })), HOLD(B.check, Object.assign({}, K.papers, { s: 58, fx: 22, fy: 15, yaw: -0.12 })),
    HOLD(B.s5 + 0.2, Object.assign({}, K.cementc, { s: 66, fx: CX + 3, fy: CY + 2, fz: 1.4, yaw: -0.2 })), HOLD(B.s6 + 0.2, Object.assign({}, K.sandc, { s: 80, fx: 24.5, fy: 5, yaw: -0.3 })), HOLD(B.eye, Object.assign({}, K.sandc, { s: 90, fx: 24.5, fy: 5, yaw: -0.1 })),
    HOLD(B.s7 + 0.3, Object.assign({}, K.papers, { s: 64, fx: 15.5, fy: 15, yaw: -0.25 })), HOLD(B.photo, Object.assign({}, K.papers, { s: 58, fx: 15.5, fy: 12, yaw: -0.05 })), HOLD(to + 0.6, Object.assign({}, K.papers, { s: 60, fx: 15.5, fy: 12, yaw: 0.15 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const good = t > B.s3 - 0.4;   // the rewind
    // truck
    S.truck.set(1, TRX, TRY, P(t, B.s1 - 0.4, B.s1 + 1.6), 'bags', good ? 12 - Math.round(12 * P(t, B.count - 0.2, B.boxes)) : 12, 0, good ? 0 : P(t, B.later - 1.4, B.later + 0.2));
    // unloaded stack, tiles, tags
    if (!good) { const showStack = P(t, B.later - 0.6, B.later); S.cement.set({ a: showStack, x: CX, y: CY, count: 14, drop: showStack });
      S.tiles.set(P(t, B.broken - 0.6, B.broken - 0.2), BX, BY, 0, 7); S.broken.set(P(t, B.broken - 0.2, B.broken + 0.2), BX - 3.0, BY - 1.5);
      S.cementTag.set(P(t, B.wrong - 0.4, B.wrong), CX + 4.6, CY - 1.4, 0, 'bad', '', -0.2); }
    else { const k = P(t, B.count - 0.2, B.boxes); S.cement.set({ a: k > 0.01 ? 1 : 0, x: CX, y: CY, count: Math.round(18 * P(t, B.count - 0.2, B.boxes)), torn: P(t, B.torn - 0.2, B.torn + 0.3) });
      S.tiles.set(P(t, B.boxes - 0.4, B.boxes + 0.2), BX, BY);
      const chk = P(t, B.order - 0.2, B.order + 0.2); S.cementTag.set(P(t, B.check - 0.6, B.check - 0.2), CX + 4.6, CY - 1.4, 0, chk > 0.5 ? 'ok' : 0, chk > 0.5 ? 'as per order' : '', -0.2); }
    // slip (sign without looking → red) / (read, count, type, condition → teal)
    const slipA = good ? P(t, B.s4 - 0.4, B.s4 + 0.2) : P(t, B.hurry - 0.5, B.hurry) * (1 - P(t, B.s3 - 0.6, B.s3 - 0.2));
    const n = good ? P(t, B.slip - 0.1, B.slip + 0.3) + P(t, B.boxes, B.boxes + 0.3) + P(t, B.order, B.order + 0.3) + P(t, B.write + 0.4, B.write + 0.8) : 0;
    const noteS = good && t > B.write ? 'NOTED: TORN BAG' : '';
    const glow = good ? P(t, B.sign + 0.4, B.sign + 0.8) : P(t, B.signs + 0.2, B.signs + 0.5);
    S.slip.set(slipA, 15.6, 17.4, 0.06, 0, glow, good ? '#2BB3A8' : '#D93A2B'); S.slip.redraw('sl' + Math.round(n * 10) + noteS, n, 99, -1, 0, noteS);
    S.pen.set(good ? P(t, B.sign - 0.4, B.sign) * (1 - P(t, B.photo - 0.4, B.photo)) : P(t, B.signs - 0.3, B.signs) * (1 - P(t, B.looking + 0.2, B.looking + 0.5)), good ? P(t, B.sign, B.sign + 0.6) : P(t, B.signs, B.signs + 0.25));
    // tally + order
    S.tally.set(good ? P(t, B.count - 0.6, B.count - 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)) : 0, 21.4, 17.8, -0.05); S.tally.redraw('t' + Math.round(12 * P(t, B.count - 0.2, B.boxes - 0.2)) + '|' + Math.round(8 * P(t, B.boxes - 0.2, B.boxes + 0.6)), 12 * P(t, B.count - 0.2, B.boxes - 0.2), 8 * P(t, B.boxes - 0.2, B.boxes + 0.6));
    S.order.set(good ? P(t, B.check - 0.5, B.check) * (1 - P(t, B.s6 - 0.4, B.s6)) : 0, 27.0, 17.0, -0.2); S.order.redraw('o' + Math.round(P(t, B.order, B.order + 0.8) * 30), P(t, B.order, B.order + 0.8) * 3);
    // sand heap + tape
    S.sand.set(good ? P(t, B.s6 - 0.6, B.s6) : 0, 24.6, 5.0); S.tape.set(good ? P(t, B.sand - 0.3, B.sand) * (1 - P(t, B.s7 - 0.3, B.s7)) : 0, 24.6, 5.0, 3.3, 2.7, P(t, B.sand, B.eng));
    // phone photo
    S.phone.set(good ? P(t, B.photo - 0.6, B.photo - 0.1) : 0, 20.5, 8.6, 'photo', 0, P(t, B.together, B.together + 0.35), 0.0);
    S.wall.set(1, 0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(4, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 4, 'Unchecked delivery', from + 0.4);
    note(env, P(t, B.hurry - 0.4, B.hurry) * (1 - P(t, B.later - 0.4, B.later)), 'THE DRIVER IS IN A HURRY', [['someone signs without looking', '#FFD2CA', P(t, B.signs - 0.3, B.signs)]], { kc: '#FF8A7A', w: 640 });
    chip(env, 'signed unchecked', S.slip.top(), P(t, B.signs + 0.3, B.signs + 0.6) * (1 - P(t, B.later - 0.4, B.later)), RED, 10, 24);
    note(env, P(t, B.later - 0.3, B.later + 0.1) * (1 - P(t, B.s3 - 0.4, B.s3)), 'LATER YOU FIND', [['fewer bags · broken tiles · wrong steel', '#FFD2CA'], ["by then, it's hard to prove", INK, P(t, B.prove - 0.3, B.prove)]], { kc: '#FF8A7A', w: 680 });
    chip(env, 'fewer bags', S.cement.top(), P(t, B.fewer, B.fewer + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)), RED, 30, 24, -40);
    chip(env, 'broken', [BX - 3.0, BY - 1.5, 0.4], P(t, B.broken, B.broken + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)), RED, 30, 24);
    note(env, P(t, B.rule - 0.4, B.rule) * (1 - P(t, B.s4 - 0.3, B.s4)), 'MAKE IT A RULE', [['someone you trust on site', TEAL, P(t, B.trust - 0.3, B.trust)], ['for every delivery', INK, P(t, B.every - 0.3, B.every)]]);
    chip(env, 'wait', S.truck.cabPt(), P(t, B.s3 + 0.3, B.s3 + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 30, 26);
    note(env, P(t, B.slip - 0.4, B.slip) * (1 - P(t, B.s5 - 0.3, B.s5)), 'BEFORE YOU SIGN', [['read the slip · count', INK, P(t, B.count - 0.3, B.count)], ['check type and grade against your order', TEAL, P(t, B.check - 0.3, B.check)]], { w: 720 });
    note(env, P(t, B.condition - 0.4, B.condition) * (1 - P(t, B.s6 - 0.3, B.s6)), 'LOOK AT THE CONDITION', [['torn bags · hard lumps · rust', INK, P(t, B.torn - 0.3, B.torn)], ['cracks · wet loads', INK, P(t, B.wet - 0.5, B.wet - 0.1)]], { w: 600 });
    chip(env, 'torn bag', S.cement.tornPt || S.cement.top(), P(t, B.torn, B.torn + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), RED, 40, 24);
    note(env, P(t, B.sand - 0.4, B.sand) * (1 - P(t, B.s7 - 0.3, B.s7)), 'SAND AND AGGREGATE', [['volume is hard to judge by eye', INK, P(t, B.eye - 0.4, B.eye)], ['ask your engineer how to check', TEAL, P(t, B.eng - 0.3, B.eng)]], { w: 640, sub: '[VERIFY: checking method — your engineer]' });
    note(env, P(t, B.write - 0.4, B.write) * f, 'ON THE SLIP, BEFORE YOU SIGN', [['write anything short or damaged', INK], ['photo of the load + the slip', TEAL, P(t, B.photo - 0.3, B.photo)]], { w: 660 });
  }
  return { from, to, keys, update, draw, words: ['hurry', 'signs', 'prove', 'trust', 'slip', 'count', 'order', 'condition', 'engineer', 'write', 'photo'] };
};
