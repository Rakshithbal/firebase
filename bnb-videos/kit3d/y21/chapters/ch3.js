// Y21 chapter 3 — Steel and cover (S3_1–S3_8). Pit A before the pour (footing + column out, base concrete in). A steel cage lowers into the pit;
// the concrete that will wrap it shows as a teal ghost ("cover"); the mistake: the cage lands flat on the base (red), rust creeps along the
// bottom bars and a crack opens in the (ghost) concrete; rewind: teal cover blocks slide under and beside the cage and lift it, the teal cover
// shell glows all round; the column bars glow orange where they anchor into the footing; headline "Look before you pour".
// [VERIFY: how missing cover leads to rust and cracking; the cover required and how column bars anchor into the footing — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s2: tl.start('S3_2'), cage: w('S3_2', 'cage'), protects: w('S3_2', 'protects'), s3: tl.start('S3_3'), cover: w('S3_3', 'cover'), s4: tl.start('S3_4'), straight: w('S3_4', 'straight'),
    nocov: w('S3_4', 'no'), moist: w('S3_4', 'moisture'), rust: w('S3_4', 'rust'), s5: tl.start('S3_5'), swells: w('S3_5', 'swells'), crack: w('S3_5', 'crack'),
    s6: tl.start('S3_6'), blocks: w('S3_6', 'blocks'), off: w('S3_6', 'off'), sides: w('S3_6', 'sides'), drawing: w('S3_6', 'drawing'),
    s7: tl.start('S3_7'), bars: w('S3_7', 'bars'), tied: w('S3_7', 'tied'), anchored: w('S3_7', 'anchored'), s8: tl.start('S3_8'), look: w('S3_8', 'look'), after: w('S3_8', 'after') };
  const keys = [HOLD(from + 0.6, cam(K.pitA, { s: 40, fz: 4.5, yaw: -0.35 })), HOLD(B.cage + 0.6, cam(K.pitA, { s: 50, fz: 2.4 })),
    HOLD(B.s3 + 0.2, cam(K.pitAc, { s: 74, yaw: -0.15, fz: 0.9, pitch: 1.12 })), HOLD(B.s4 + 0.6, cam(K.pitAc, { s: 82, yaw: -0.35, fz: 0.7, pitch: 1.12 })),
    HOLD(B.s6 + 0.3, cam(K.pitAc, { s: 74, yaw: -0.1, fz: 0.9, pitch: 1.12 })), HOLD(B.s7 + 0.2, cam(K.pitA, { s: 60, yaw: -0.4, fz: 2.4 })),
    HOLD(B.s8 + 0.1, cam(K.pitA, { s: 48, yaw: -0.2, fz: 3.0 })), HOLD(to + 0.5, cam(K.pitA, { s: 50, yaw: -0.05, fz: 3.0 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const drop = P(t, B.cage - 0.6, B.cage + 1.4);
    // phases: concept (cover shown, cage lifted) → mistake (flat, rust, crack) → fix (blocks, lifted, shell) → anchors glow
    const concept = P(t, B.cover - 0.6, B.cover - 0.1) * (1 - P(t, B.s4 - 0.1, B.s4 + 0.4)), mistake = P(t, B.straight - 0.3, B.straight + 0.3) * (1 - P(t, B.s6 - 0.2, B.s6 + 0.3)), fix = P(t, B.blocks - 0.6, B.off + 0.2);
    const lift = Math.max(concept, fix);
    C.footA.set(0); C.column.set(0);
    if (mistake > 0.01) C.footA.set(1, 1, 'red', 0.35 * P(t, B.swells - 0.4, B.swells + 0.2), 0.45 * P(t, B.swells - 0.5, B.swells));
    C.footCracks.set(P(t, B.crack - 0.2, B.crack + 0.8) * mistake, 0);
    C.cage.set(1, drop, lift, P(t, B.rust - 0.6, B.rust + 1.2) * mistake, P(t, B.nocov - 0.2, B.nocov + 0.2) * mistake, P(t, B.anchored - 0.3, B.anchored + 0.3) * (1 - P(t, B.s8 + 0.6, B.s8 + 1.4)));
    C.covers.set(fix); C.shell.set(Math.max(P(t, B.cover - 0.3, B.cover + 0.2) * (1 - P(t, B.s4 - 0.1, B.s4 + 0.3)), P(t, B.sides, B.sides + 0.5) * (1 - P(t, B.s7 + 0.3, B.s7 + 0.8))));
    env.counter(3, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Steel with no cover', from + 0.4);
    const a2 = P(t, B.protects - 0.4, B.protects) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'CONCRETE AROUND THE STEEL', [['protects it from moisture', INK], ['that layer is called cover', TEAL, P(t, B.cover - 0.4, B.cover)]]);
    chip(env, 'cover', [9.25, 7, 0.4], P(t, B.cover - 0.1, B.cover + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 30, 26, 60);
    const a4 = P(t, B.nocov - 0.3, B.nocov + 0.1) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a4, 'CAGE STRAIGHT ON THE BASE', [['no cover under it', RED], ['moisture → rust → cracks', INK, P(t, B.moist - 0.4, B.crack)]]);
    chip(env, 'rust', [5.0, 4.6, 0.35], P(t, B.rust - 0.1, B.rust + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), RED, 40, 24, -70);
    chip(env, 'swells · cracks', C.footA.front, P(t, B.crack - 0.2, B.crack + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)), RED, -50, 24, 90);
    const a6 = P(t, B.blocks - 0.5, B.blocks - 0.1) * (1 - P(t, B.s7 - 0.3, B.s7));
    note(env, a6, 'THE FIX', [['cover blocks under and around', TEAL], ['off the ground · away from the sides', INK, P(t, B.off - 0.4, B.sides)]], { sub: "[how much cover: your engineer's drawing]" });
    const a7 = P(t, B.bars - 0.4, B.bars) * (1 - P(t, B.s8 - 0.3, B.s8));
    note(env, a7, 'CHECK THE CAGE', [['right bars · tied firmly', INK], ['column bars anchored as drawn', BRAND.orange, P(t, B.anchored - 0.4, B.anchored)]]);
    const a8 = P(t, B.look - 0.4, B.look) * f;
    note(env, a8, 'BEFORE THE POUR', [['Look before you pour', BRAND.orange], ["after it, you can't", INK, P(t, B.after - 0.4, B.after)]]);
  }
  return { from, to, keys, update, draw, words: ['cage', 'cover', 'straight', 'rust', 'swells', 'crack', 'blocks', 'anchored', 'look', 'pour'] };
};
