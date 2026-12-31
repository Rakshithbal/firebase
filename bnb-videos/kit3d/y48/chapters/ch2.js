// Y48 chapter 2 — No wastage margin (S2_1–S2_8). Tile boxes with a broken tile beside them, the steel bundle, a sand heap ("some loss is normal").
// The brick stack runs out while the wall rises, and the wall stops short with a red gap; mason tools sit idle; a rush truck brings tile boxes with an
// off-shade batch strip (red). The opposite: an overstock pile dims red. Rewind: teal margin layers sit on each stack with a blank tag
// "[ask your engineer]"; a SAMPLE quote card ticks "wastage: inside / on top?"; tile boxes share one batch strip and spare tiles sit on a shelf.
// [VERIFY: some wastage is normal; how the margin is decided; count wastage once; batches of tiles/paint may not match — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), s2: tl.start('S2_2'), lost: w('S2_2', 'lost'), tiles: w('S2_2', 'tiles'), break: w('S2_2', 'break'), offcuts: w('S2_2', 'offcuts'), spilled: w('S2_2', 'spilled'),
    s3: tl.start('S2_3'), paper: w('S2_3', 'paper'), short: w('S2_3', 'short'), middle: w('S2_3', 'middle'),
    s4: tl.start('S2_4'), masons: w('S2_4', 'masons'), rush: w('S2_4', 'rush'), batch: w('S2_4', 'batch'), match: w('S2_4', 'match'),
    s5: tl.start('S2_5'), opposite: w('S2_5', 'opposite'), much: w('S2_5', 'much'), money: w('S2_5', 'money'), damaged: w('S2_5', 'damaged'),
    s6: tl.start('S2_6'), margin: w('S2_6', 'margin'), each: w('S2_6', 'each'),
    s7: tl.start('S2_7'), inside: w('S2_7', 'inside'), top: w('S2_7', 'top'), twice: w('S2_7', 'twice'),
    s8: tl.start('S2_8'), one: w('S2_8', 'one'), spare: w('S2_8', 'spare'), repairs: w('S2_8', 'repairs') };
  const TX = 24.8, TY = 16.5;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.stacks, { s: 42, yaw: -0.6 })), HOLD(B.s2 + 0.2, Object.assign({}, K.tilesc, { s: 80, fy: 15 })), HOLD(B.offcuts - 0.4, Object.assign({}, K.stacks, { s: 48, yaw: -0.25, fy: 14 })),
    HOLD(B.s3 + 0.1, Object.assign({}, K.wall, { s: 48, fx: 12, fy: 23, yaw: -0.45 })), HOLD(B.short + 0.3, Object.assign({}, K.wall, { s: 58, fx: 13, fy: 25, yaw: -0.25 })),
    HOLD(B.rush - 0.3, Object.assign({}, K.stacks, { s: 48, fx: 17, fy: 20, yaw: -0.15 })), HOLD(B.s5 + 0.4, Object.assign({}, K.stacks, { s: 45, fx: 19, fy: 21, yaw: -0.5 })),
    HOLD(B.s6 + 0.3, Object.assign({}, K.stacks, { s: 42, fx: 15, fy: 15, yaw: -0.3 })), HOLD(B.s7 + 0.2, Object.assign({}, K.board, { s: 90, fy: 13, yaw: -0.25 })), HOLD(B.top, Object.assign({}, K.board, { s: 99, fy: 13, yaw: -0.05 })),
    HOLD(B.s8 + 0.3, Object.assign({}, K.tilesc, { s: 74, fx: 25.5, fy: 19, yaw: -0.5 })), HOLD(to + 0.6, Object.assign({}, K.tilesc, { s: 77, fx: 25.5, fy: 19, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const fix = P(t, B.s6 - 0.3, B.s6 + 0.3);
    // the stacks (default site, minus cement drama)
    S.steel.set({ a: 1, x: L.steel[0], y: L.steel[1] }); S.cement.set({ a: 1, x: L.cement[0], y: L.cement[1] }); S.sand.set(1, ...L.sand); S.agg.set(1, ...L.agg);
    S.broken.set(P(t, B.break - 0.2, B.break + 0.3) * (1 - fix), TX - 3.4, TY - 1.2);
    // bricks run out while the wall rises; then it stops short (red gap)
    const build = P(t, B.s3 - 0.2, B.short + 0.2), wallBuilt = 0.2 + 0.45 * build, gap = P(t, B.short, B.short + 0.4) * (1 - fix);
    S.bricks.set(1, ...L.bricks, fix > 0.5 ? 1 : 1 - build * 0.999); S.wall.set(fix > 0.5 ? 0.2 + 0.8 * P(t, B.s6 - 0.3, B.s6 + 1.5) : wallBuilt, gap);
    S.tools.set(P(t, B.masons - 0.4, B.masons) * (1 - fix), 12, 24.6);
    // rush truck with off-shade boxes
    const rush = P(t, B.rush - 0.9, B.rush + 0.3); S.truck.set(rush > 0 && fix < 0.5 ? 1 : 0, 14.5, 20.5, rush, 'boxes', 12, 12 * P(t, B.batch - 0.2, B.batch + 0.2), P(t, B.s5 - 0.6, B.s5));
    // overstock pile (the opposite mistake)
    S.overBoxes.set(P(t, B.much - 0.4, B.much) * (1 - P(t, B.s6 - 0.4, B.s6)), 19.5, 21.5, 0, 99, 99 * P(t, B.money - 0.2, B.money + 0.2), 0.1, P(t, B.damaged - 0.2, B.damaged + 0.3));
    // tiles: same batch (fix), spare shelf
    S.tiles.set(1, TX, TY, 0, 99, 0, 0); S.shelf.set(P(t, B.spare - 0.4, B.spare + 0.1), 26.2, 22);
    // margins + tag
    const mg = (i) => P(t, B.margin - 0.4 + i * 0.25, B.margin + i * 0.25) * (1 - P(t, B.s8 - 0.5, B.s8));
    S.marginBricks.set(mg(0), ...L.bricks, S.bricks.H); S.marginCement.set(mg(1), ...L.cement, S.cement.H); S.marginSteel.set(mg(2), ...L.steel, S.BTOP); S.marginTiles.set(mg(3), TX, TY, S.tiles.H);
    S.marginTag.set(P(t, B.margin, B.margin + 0.4) * (1 - P(t, B.s7 - 0.4, B.s7)), 15, 12.5);
    S.quote.set(P(t, B.s7 - 0.3, B.s7 + 0.3) * (1 - P(t, B.s8 - 0.4, B.s8)), 15, 12.5); S.quote.redraw('q' + Math.round(P(t, B.twice - 0.4, B.twice) * 10), 0 + P(t, B.twice - 0.4, B.twice) * 2);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const fixA = 1 - P(t, B.s6 - 0.4, B.s6);
    env.counter(2, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 2, 'No wastage margin', from + 0.4);
    note(env, P(t, B.lost - 0.4, B.lost) * (1 - P(t, B.s3 - 0.3, B.s3)), 'SOME LOSS IS NORMAL', [['tiles get cut, some break', INK, P(t, B.tiles - 0.3, B.tiles)], ['offcuts · spills with every mix', INK, P(t, B.offcuts - 0.3, B.offcuts)]], { sub: '[VERIFY with your engineer]' });
    chip(env, 'cut + broken', [TX - 3.4, TY - 1.2, 0.6], P(t, B.break, B.break + 0.3) * (1 - P(t, B.offcuts - 0.6, B.offcuts - 0.3)), RED, 30, 22);
    chip(env, 'offcuts', S.steel.end(), P(t, B.offcuts, B.offcuts + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 30, 22);
    chip(env, 'spills', S.sand.top(), P(t, B.spilled, B.spilled + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 20, 22);
    note(env, P(t, B.paper - 0.4, B.paper) * (1 - P(t, B.s4 - 0.3, B.s4)), 'ONLY THE AMOUNT ON PAPER', [['you run short mid-work', '#FFD2CA', P(t, B.short - 0.3, B.short)]], { kc: '#FF8A7A', w: 620 });
    chip(env, 'ran out', S.wall.gapPt, P(t, B.short + 0.3, B.short + 0.6) * fixA, RED, 10, 26);
    chip(env, 'masons wait', S.tools.top(12, 24.6), P(t, B.masons, B.masons + 0.3) * (1 - P(t, B.rush, B.rush + 0.3)), RED, 20, 22);
    note(env, P(t, B.rush - 0.4, B.rush) * (1 - P(t, B.s5 - 0.3, B.s5)), 'RUSH ORDER', [['a new batch of tiles or paint', '#FFD2CA'], ['may not match the old one', INK, P(t, B.match - 0.3, B.match)]], { kc: '#FF8A7A' });
    chip(env, 'different batch?', S.truck.bedPt(), P(t, B.batch, B.batch + 0.3) * (1 - P(t, B.s5 - 0.5, B.s5 - 0.2)), RED, 40, 24);
    note(env, P(t, B.opposite - 0.4, B.opposite) * (1 - P(t, B.s6 - 0.3, B.s6)), 'THE OPPOSITE MISTAKE', [['far too much "just in case"', '#FFD2CA'], ['locks up money · leftovers spoil', INK, P(t, B.money - 0.3, B.money)]], { kc: '#FF8A7A', w: 640 });
    chip(env, 'overstock', S.overBoxes.top(), P(t, B.much, B.much + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)), RED, 20, 24);
    note(env, P(t, B.margin - 0.5, B.margin - 0.1) * (1 - P(t, B.s7 - 0.3, B.s7)), 'ASK YOUR ENGINEER', [['a wastage margin', TEAL], ['for each material', INK, P(t, B.each - 0.3, B.each)]], { sub: '[VERIFY: the margin comes from your engineer]' });
    note(env, P(t, B.inside - 0.6, B.inside - 0.2) * (1 - P(t, B.s8 - 0.3, B.s8)), 'ASK YOUR CONTRACTOR', [['is wastage inside the quote, or on top?', INK], ['so it is not counted twice', TEAL, P(t, B.twice - 0.3, B.twice)]], { w: 700 });
    note(env, P(t, B.one - 0.4, B.one) * f, 'TILES AND PAINT', [['the full amount, from one batch', TEAL], ['keep a few spares for repairs', INK, P(t, B.spare - 0.3, B.spare)]], { w: 640 });
    chip(env, 'one batch', S.tiles.top(), P(t, B.one, B.one + 0.3) * f, TEAL, 20, 24);
    chip(env, 'spares', S.shelf.top(26.2, 22), P(t, B.spare + 0.1, B.spare + 0.4) * f, TEAL, 20, 24);
  }
  return { from, to, keys, update, draw, words: ['lost', 'short', 'batch', 'match', 'opposite', 'margin', 'twice', 'batch', 'spare'] };
};
