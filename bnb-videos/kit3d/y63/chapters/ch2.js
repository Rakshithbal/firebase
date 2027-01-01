// Y63 chapter 2 — Weight and the structure (S2_1–S2_5). A platform scale in front: a stack of each type settles in turn, the needle leans far (red),
// far (fly-ash), then only a little (AAC) — no numbers (S2_1). The samples sink, the RCC frame rises at the back and the three wall types fill its bays
// (S2_2); load arrows press down from the walls into beams and footings, thinner for the AAC bay (S2_3); a swap arrow changes a bay on site and flashes red,
// "older-style house: walls carry the roof" (S2_4); the SAMPLE drawing unrolls, its blank "[wall type · from your engineer]" box glows teal (S2_5).
// [VERIFY: AAC usually lighter; lighter walls and load; framed vs load-bearing; fix the wall type in the design — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, Fr = C.frame;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), obvious: w('S2_1', 'obvious'), aac: w('S2_1', 'aac'), heavier: w('S2_1', 'heavier'), s2: tl.start('S2_2'), columns: w('S2_2', 'columns'), walls: w('S2_2', 'walls'), gaps: w('S2_2', 'gaps'),
    s3: tl.start('S2_3'), weight: w('S2_3', 'weight'), lighter: w('S2_3', 'lighter'), eng: w('S2_3', 'engineer'), s4: tl.start('S2_4'), swap: w('S2_4', 'swap'), planned: w('S2_4', 'planned'), older: w('S2_4', 'olderstyle'), diff: w('S2_4', 'different'),
    s5: tl.start('S2_5'), eng5: w('S2_5', 'engineer'), design: w('S2_5', 'design') };
  const keys = [HOLD(from + 0.6, cam(K.scale, { s: 40, yaw: -0.3 })), HOLD(B.obvious - 0.2, cam(K.scale, { yaw: -0.14 })), HOLD(B.heavier - 0.3, cam(K.scale, { s: 58, yaw: -0.04, fz: 3.6 })),
    HOLD(B.s2 + 0.2, cam(K.frame, { s: 22, yaw: -0.4 })), HOLD(B.gaps - 0.3, cam(K.frame, { yaw: -0.2 })), HOLD(B.s3 + 0.3, cam(K.frame, { s: 34, yaw: -0.12, fz: 1.2 })),
    HOLD(B.lighter - 0.3, cam(K.frame, { s: 42, yaw: -0.02, fx: 21, fz: 1.6 })), HOLD(B.s4 + 0.2, cam(K.frame, { s: 40, yaw: -0.2, fx: 19, fz: 2.4, tx: 1160 })), HOLD(B.older - 0.4, cam(K.frame, { s: 26, yaw: -0.36 })),
    HOLD(B.s5 - 0.1, cam(K.drawing, { s: 52, yaw: -0.18 })), HOLD(B.eng5 - 0.2, cam(K.drawing, { s: 80, yaw: -0.06 })), HOLD(to + 0.4, cam(K.drawing, { s: 80, yaw: -0.02 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const sink = 1 - P(t, B.s2 - 0.2, B.s2 + 0.8); S.forEach((s) => s.set({ show: sink }));
    const st = [P(t, B.s1 + 0.2, B.s1 + 1.0) + P(t, B.obvious - 0.3, B.obvious + 0.4), P(t, B.obvious - 0.1, B.obvious + 0.6) + P(t, B.aac - 0.6, B.aac), P(t, B.aac - 0.3, B.aac + 0.4)];
    const nd = 0.86 * P(t, B.s1 + 0.7, B.s1 + 1.3) * (1 - 0.1 * P(t, B.obvious - 0.3, B.obvious + 0.2)) + 0.05 * P(t, B.obvious + 0.3, B.obvious + 0.8);
    const needle = t < B.aac - 0.1 ? nd : 0.81 - 0.55 * P(t, B.aac + 0.1, B.aac + 0.7);
    C.scale.set({ show: 1 - P(t, B.s2 - 0.2, B.s2 + 0.6), stacks: st, needle });
    const fr = P(t, B.s2 - 0.3, B.columns + 0.4);
    const sw = P(t, B.swap - 0.3, B.swap + 0.3) * (1 - P(t, B.planned - 0.1, B.planned + 0.4));
    Fr.set({ t, show: P(t, B.s2 - 0.5, B.s2), rise: fr, walls: [0, 1, 2].map((i) => P(t, B.walls - 0.2 + i * 0.35, B.walls + 0.8 + i * 0.35)),
      hi: [0, 1, 2].map((i) => P(t, B.walls + i * 0.35, B.walls + 0.4 + i * 0.35) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2))), hiCol: BRAND.orange,
      load: P(t, B.weight - 0.3, B.weight + 0.3) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)), foot: P(t, B.weight + 0.4, B.weight + 0.9) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)),
      swap: sw ? 0.2 + 0.78 * sw : 0, roof: P(t, B.older - 0.3, B.older + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5)) });
    C.drawing.set(P(t, B.s5 - 0.6, B.s5 + 0.1), P(t, B.s5 - 0.1, B.s5 + 1.2)); C.drawing.redraw('g' + Math.round(P(t, B.eng5 - 0.2, B.eng5 + 0.3) * 10), P(t, B.eng5 - 0.2, B.eng5 + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Weight and the structure', from + 0.4);
    note(env, P(t, B.s1 + 0.6, B.s1 + 1.0) * (1 - P(t, B.aac - 0.6, B.aac - 0.2)), 'PICK UP ONE OF EACH', [['red and fly-ash: heavier', INK, P(t, B.obvious - 0.2, B.obvious + 0.2)]], { w: 600 });
    note(env, P(t, B.aac - 0.2, B.aac + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)), 'AAC', [['usually the lightest for its size', TEAL]], { w: 620 });
    chip(env, 'columns and beams carry the house', Fr.colAt(1), P(t, B.columns - 0.1, B.columns + 0.3) * (1 - P(t, B.walls + 0.6, B.walls + 1.0)), '#2F5F92', 150, 24);
    note(env, P(t, B.gaps - 0.4, B.gaps) * (1 - P(t, B.s3 - 0.3, B.s3)), 'IN MOST NEW HOUSES', [['walls fill the gaps', INK], ['between columns and beams', INK]], { w: 580 });
    note(env, P(t, B.weight - 0.4, B.weight) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WALLS STILL ADD WEIGHT', [['to the beams and the foundation', INK], ['your engineer may allow for it', TEAL, P(t, B.eng - 0.4, B.eng)]], { w: 640 });
    chip(env, 'lighter wall · less load', Fr.bays[2].mid, P(t, B.lighter - 0.1, B.lighter + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 140, 24);
    note(env, P(t, B.swap - 0.4, B.swap) * (1 - P(t, B.older - 0.5, B.older - 0.1)), 'THE MISTAKE', [['swapping the block on site', RED], ['the structure is designed for the planned walls', INK, P(t, B.planned - 0.5, B.planned)]], { w: 760 });
    note(env, P(t, B.older - 0.2, B.older + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'OLDER-STYLE HOUSE', [['walls carry the roof', INK], ['the rules are different', '#FFB37E', P(t, B.diff - 0.4, B.diff)]], { w: 560 });
    note(env, P(t, B.s5 + 0.1, B.s5 + 0.5) * f, 'TELL YOUR ENGINEER', [['what you plan to use', INK], ['before the design is final', TEAL, P(t, B.design - 0.4, B.design)]], { w: 580 });
  }
  return { from, to, keys, update, draw, words: ['pick', 'obvious', 'aac', 'lightest', 'heavier', 'columns', 'beams', 'gaps', 'weight', 'lighter', 'swap', 'planned', 'olderstyle', 'roof', 'engineer', 'design', 'final'] };
};
