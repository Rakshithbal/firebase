// Y33 chapter 4 — Ponding test (S4_1–S4_8). The coated bathroom floor: drains blocked, water fills evenly over the coat ("water"), a level post
// clips on; "checks below" → the room below; the common mistakes: the tile stack waits with a WAIT board ("tiler"), "ended too early" (red);
// only the top checked while a stain spreads on the room's back wall and red drips fall ("below"); tiles laid over the test ("breaking new tiles");
// "how long: ask your engineer"; the level is marked ("mark"), drops (red gap, "drops"), a damp spot shows ("damp"), a teal patch goes on ("fix"),
// the water fills again, the wall stays dry ("again"); tiles go on, a dated photo card rises (orange headline "Test before tiles").
// [VERIFY: how a ponding test is done; how long the water should stand (no figure on screen); checking the ceiling and walls below; re-testing — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => { const k = Object.assign({}, b, o); k.s *= b.z || 1; delete k.z; return k; };
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { skip: w('S4_1', 'skipping'), badly: w('S4_1', 'badly'), s2: tl.start('S4_2'), blocked: w('S4_2', 'blocked'), water: w('S4_2', 'water'), standing: w('S4_2', 'standing'), below: w('S4_2', 'below'),
    s3: tl.start('S4_3'), notT: w('S4_3', 'testing'), tiler: w('S4_3', 'tiler'), early: w('S4_3', 'early'), s4: tl.start('S4_4'), top: w('S4_4', 'top'), ceiling: w('S4_4', 'ceiling'), walls: w('S4_4', 'walls'),
    s5: tl.start('S4_5'), tiles: w('S4_5', 'tiles'), breaking: w('S4_5', 'breaking'), s6: tl.start('S4_6'), long: w('S4_6', 'long'), mark: w('S4_6', 'mark'), start: w('S4_6', 'start'),
    s7: tl.start('S4_7'), drops: w('S4_7', 'drops'), damp: w('S4_7', 'damp'), cause: w('S4_7', 'cause'), fix: w('S4_7', 'fix'), again: w('S4_7', 'again'),
    s8: tl.start('S4_8'), tilesOn: w('S4_8', 'tiles'), photo: w('S4_8', 'photo') };
  const keys = [HOLD(from + 0.6, cam(K.bath, { s: 40, yaw: 0.15 })), HOLD(B.below - 0.6, cam(K.room, { s: 30, yaw: 0.05 })), HOLD(B.s3 + 0.2, cam(K.front, { s: 30, fx: 20, fy: 13, fz: 4, yaw: 0.05 })),
    HOLD(B.s4 + 0.1, cam(K.room, { s: 32, yaw: -0.15, fx: 18 })), HOLD(B.s5 + 0.7, cam(K.bath, { s: 38, yaw: -0.05 })), HOLD(B.s6 + 0.2, cam(K.bath, { s: 52, yaw: 0.3, fx: 23.5, fy: 20, fz: 10.2 })),
    HOLD(B.damp - 0.6, cam(K.room, { s: 30, yaw: 0.1, fx: 19 })), HOLD(B.fix - 0.4, cam(K.bath, { s: 44, yaw: 0.1, fy: 25 })), HOLD(B.s8 + 0.2, cam(K.front, { s: 30, fx: 15, fy: 15, fz: 5, yaw: -0.05 })), HOLD(B.photo - 0.2, cam(K.front, { s: 36, fx: 11.5, fy: 12.4, fz: 3.6, yaw: 0.12 })),
    HOLD(to + 0.5, cam(K.front, { s: 38, fx: 11.5, fy: 12.4, fz: 3.6, yaw: 0.2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    C.coatT.set(1); C.coatB.set(1); C.fillet.set(1, 1); C.upturn.set(1);
    const tilesBad = P(t, B.tiles - 0.4, B.tiles + 0.6) * (1 - P(t, B.s6 - 0.4, B.s6)), tilesOn = P(t, B.tilesOn - 0.4, B.tilesOn + 0.6);
    C.tiles.set(tilesOn, Math.max(tilesBad, tilesOn));
    const fill1 = P(t, B.water - 0.3, B.standing + 0.6) * (1 - P(t, B.tiles - 0.6, B.tiles - 0.2)), fill2 = P(t, B.s6 - 0.4, B.s6 + 0.6) * (1 - P(t, B.fix - 0.4, B.fix)), fill3 = P(t, B.again - 0.3, B.again + 0.8) * (1 - P(t, B.tilesOn - 0.6, B.tilesOn - 0.2));
    const drop = P(t, B.drops - 0.3, B.drops + 0.6) * (1 - P(t, B.fix - 0.4, B.fix));
    C.ponding.set(Math.max(fill1, fill2, fill3), Math.max(P(t, B.standing - 0.2, B.standing + 0.3) * (1 - P(t, B.tiles - 0.6, B.tiles - 0.2)), P(t, B.mark - 0.3, B.mark + 0.3) * (1 - P(t, B.tilesOn - 0.6, B.tilesOn - 0.2))), drop);
    C.openings.set(P(t, B.blocked - 0.2, B.blocked + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), P(t, B.blocked - 0.2, B.blocked + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 0);
    C.tileStack.set(P(t, B.tiler - 0.4, B.tiler + 0.3) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2))); C.waitB.set(P(t, B.tiler - 0.2, B.tiler + 0.5) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2)));
    const leak1 = P(t, B.s4 + 0.3, B.ceiling + 0.6) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.3)), leak2 = P(t, B.damp - 0.4, B.damp + 0.6) * (1 - P(t, B.again, B.again + 0.8));
    C.below.set(0, Math.max(leak1, leak2), 0, Math.max(leak1, leak2 * 0.8), t);
    C.patch.set(P(t, B.fix - 0.2, B.fix + 0.4) * (1 - P(t, B.tilesOn - 0.6, B.tilesOn)));
    C.photoB.set(P(t, B.photo - 0.5, B.photo + 0.3) * f); C.photoB.redraw('p' + Math.round(P(t, B.photo + 0.2, B.photo + 0.7) * 10), P(t, B.photo + 0.2, B.photo + 0.7));
    env.counter(4, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Skipping the ponding test', from + 0.4);
    const a2 = P(t, B.blocked - 0.4, B.blocked) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'PONDING TEST', [['drains blocked · water kept standing', INK], ['then check below for damp', TEAL, P(t, B.below - 0.4, B.below)]]);
    chip(env, 'drain blocked', C.openings.trap, P(t, B.blocked, B.blocked + 0.3) * (1 - P(t, B.water + 0.6, B.water + 0.9)), '#4A5F7A', 40, 24);
    chip(env, 'level post', C.ponding.post, P(t, B.standing, B.standing + 0.3) * (1 - P(t, B.below - 0.9, B.below - 0.6)), '#2F5F92', 30, 24);
    const e3 = 1 - P(t, B.s4 - 0.3, B.s4);
    note(env, P(t, B.notT - 0.4, B.notT) * e3, 'COMMON MISTAKES', [['no test: "the tiler is waiting"', RED], ['ending the test too early', RED, P(t, B.early - 0.4, B.early)]]);
    chip(env, 'tiles waiting', C.tileStack.at, P(t, B.tiler, B.tiler + 0.3) * e3, '#4A5F7A', 30, 24);
    note(env, P(t, B.top - 0.4, B.top) * (1 - P(t, B.s5 - 0.3, B.s5)), 'CHECKING ONLY THE TOP', [['look at the ceiling and walls below', INK]]);
    chip(env, 'damp below', C.below.drip[1], P(t, B.walls - 0.2, B.walls + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, 30, 24);
    note(env, P(t, B.tiles - 0.4, B.tiles) * (1 - P(t, B.s6 - 0.3, B.s6)), 'TESTING AFTER THE TILES', [['a repair means breaking new tiles', RED, P(t, B.breaking - 0.4, B.breaking)]]);
    note(env, P(t, B.long - 0.4, B.long) * (1 - P(t, B.s7 - 0.3, B.s7)), 'HOW LONG SHOULD IT STAND?', [['ask your engineer', INK], ['mark the level at the start', TEAL, P(t, B.mark - 0.4, B.mark)]]);
    chip(env, 'level marked', C.ponding.post, P(t, B.mark, B.mark + 0.3) * (1 - P(t, B.s7 - 0.3, B.s7)), BRAND.orange, 30, 24);
    chip(env, 'level dropped', C.ponding.post, P(t, B.drops, B.drops + 0.3) * (1 - P(t, B.damp - 0.9, B.damp - 0.6)), RED, 30, 24);
    chip(env, 'damp spot', C.below.drip[1], P(t, B.damp, B.damp + 0.3) * (1 - P(t, B.fix - 0.6, B.fix - 0.3)), RED, 30, 24);
    note(env, P(t, B.cause - 0.4, B.cause) * (1 - P(t, B.s8 - 0.3, B.s8)), 'FOUND A LEAK?', [['find the cause · fix it', TEAL], ['test again', TEAL, P(t, B.again - 0.4, B.again)]]);
    chip(env, 'patched', C.patch.at, P(t, B.fix, B.fix + 0.3) * (1 - P(t, B.again - 0.3, B.again)), TEAL, 30, 24);
    note(env, P(t, B.s8 - 0.2, B.s8 + 0.2) * f, 'ONLY THEN', [['Test before tiles', BRAND.orange], ['keep a dated photo', INK, P(t, B.photo - 0.4, B.photo)]]);
  }
  return { from, to, keys, update, draw, words: ['skipping', 'blocked', 'standing', 'below', 'tiler', 'early', 'ceiling', 'walls', 'breaking', 'long', 'mark', 'drops', 'damp', 'again', 'photo'] };
};
