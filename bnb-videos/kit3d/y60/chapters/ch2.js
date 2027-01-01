// Y60 chapter 2 — Layout (S2_1–S2_8). The rooms sink away and only the shell stays: "decide the staircase first"; the stair block cycles through
// three choices: S2_2 inside near the entrance (its floor area shaded orange), S2_3 outside along the right side with a rain cover, S2_4 in the
// middle as a divider — it swings across the kitchen–dining path (red), then shifts into the passage (teal); S2_5 it settles inside near the
// entrance glowing orange + the 3D board "decide the stair first · which fits? your engineer · outside stairs: local rules"; S2_6 the rooms rise
// with labels (Living in front, Kitchen, the utility yard behind it with its own door, a wash area and a drying line); S2_7 Bed 1 + Bed 2, the
// attached bath, the common bath + a dotted guest path that never crosses a bedroom; S2_8 wardrobe walls, a loft and the under-stair store glow.
// [VERIFY: stair options for this plot, floor area used, rules on outside stairs — engineer / local authority]. No sizes.
import { W, gcard, chip, win, roomsK, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { decision: w('S2_1', 'decision'), staircase: w('S2_1', 'staircase'), decide: w('S2_1', 'decide'), three: w('S2_1', 'three'),
    s2: tl.start('S2_2'), inside: w('S2_2', 'inside'), priv: w('S2_2', "it's"), floor: w('S2_2', 'floor'),
    s3: tl.start('S2_3'), outside: w('S2_3', 'outside'), saves: w('S2_3', 'saves'), entry: w('S2_3', 'entry'), room: w('S2_3', 'room'), cover: w('S2_3', 'cover'),
    s4: tl.start('S2_4'), middle: w('S2_4', 'middle'), divider: w('S2_4', 'divider'), block: w('S2_4', 'block'), split: w('S2_4', 'split'), dining: w('S2_4', 'dining'),
    s5: tl.start('S2_5'), eng: w('S2_5', 'engineer'), fits: w('S2_5', 'fits'), rules: w('S2_5', 'rules'),
    s6: tl.start('S2_6'), rooms: w('S2_6', 'rooms'), living: w('S2_6', 'living'), kitchen: w('S2_6', 'kitchen'), utility: w('S2_6', 'utility'), door: w('S2_6', 'door'), washing: w('S2_6', 'washing'),
    s7: tl.start('S2_7'), bedrooms: w('S2_7', 'bedrooms'), attached: w('S2_7', 'attached'), common: w('S2_7', 'common'), guests: w('S2_7', 'guests'), without: w('S2_7', 'without'),
    s8: tl.start('S2_8'), storage: w('S2_8', 'storage'), wardrobe: w('S2_8', 'wardrobe'), loft: w('S2_8', 'loft'), store: w('S2_8', 'store') };
  const SHELL = { s: 20.5, yaw: -0.45, pitch: 0.85, tx: 1150, ty: 620, fx: 12, fy: 21, fz: 1 };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 19.2, yaw: -0.35, pitch: 0.9 })), HOLD(B.staircase - 0.3, Object.assign({}, SHELL, { yaw: -0.55 })),
    HOLD(B.three, Object.assign({}, SHELL, { yaw: -0.4 })),
    HOLD(B.inside + 0.3, { s: 40.6, yaw: 0.5, pitch: 0.72, tx: 1150, ty: 620, fx: 17.5, fy: 15.5, fz: 1.5 }), HOLD(B.s3 - 0.2, { s: 40.6, yaw: 0.38, pitch: 0.72, tx: 1150, ty: 620, fx: 17.5, fy: 15.5, fz: 1.5 }),
    HOLD(B.outside + 0.6, { s: 36.4, yaw: -1.15, pitch: 0.9, tx: 1150, ty: 620, fx: 20, fy: 17, fz: 2.5 }), HOLD(B.s4 - 0.2, { s: 36.4, yaw: -1.0, pitch: 0.9, tx: 1150, ty: 620, fx: 20, fy: 17, fz: 2.5 }),
    HOLD(B.middle + 0.5, Object.assign({}, C.top, { s: 33.6, yaw: -0.3, pitch: 0.62, fx: 9, fy: 24 })), HOLD(B.s5 - 0.3, Object.assign({}, C.top, { s: 33.6, yaw: -0.15, pitch: 0.62, fx: 9, fy: 24 })),
    HOLD(B.s5 + 0.6, { s: 40.6, yaw: 0.5, pitch: 0.72, tx: 1150, ty: 620, fx: 17.5, fy: 15.5, fz: 1.5 }), HOLD(B.rules - 0.6, { s: 40.6, yaw: 0.42, pitch: 0.72, tx: 1150, ty: 620, fx: 17.5, fy: 15.5, fz: 1.5 }),
    HOLD(B.rules + 0.5, P.boardCam(P.boards.stair, { yaw: -0.25, tx: 1240 })), HOLD(B.s6 - 0.2, P.boardCam(P.boards.stair, { yaw: -0.38, tx: 1240 })),
    HOLD(B.s6 + 1.0, Object.assign({}, C.top, { s: 20.5, yaw: -0.35, pitch: 0.66, fy: 24 })), HOLD(B.kitchen - 0.2, Object.assign({}, C.top, { s: 20.5, yaw: -0.25, pitch: 0.66, fy: 24 })),
    HOLD(B.utility + 0.4, Object.assign({}, C.back, { s: 32, yaw: -0.15, pitch: 0.5, fx: 6.5, fy: 35.5, ty: 560 })), HOLD(B.s7 - 0.3, Object.assign({}, C.back, { s: 32, yaw: 0.05, pitch: 0.5, fx: 6.5, fy: 35.5, ty: 560 })),
    HOLD(B.bedrooms + 0.4, Object.assign({}, C.top, { s: 31.5, yaw: -0.5, pitch: 0.62, fx: 14, fy: 25 })), HOLD(B.s8 - 0.3, Object.assign({}, C.top, { s: 31.5, yaw: -0.35, pitch: 0.62, fx: 14, fy: 25 })),
    HOLD(B.s8 + 0.9, Object.assign({}, C.mid, { s: 33.6, yaw: -0.75, pitch: 0.85, fx: 15, fy: 24, fz: 2 })), HOLD(to + 0.3, Object.assign({}, C.mid, { s: 33.6, yaw: -0.6, pitch: 0.85, fx: 15, fy: 24, fz: 2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // rooms sink away (the shell stays), then rise again from S2_6
    const rk = Math.max(1 - pr(t, from + 0.3, B.staircase), pr(t, B.rooms - 0.3, B.rooms + 1.8)); roomsK(P.house, rk);
    // stair pose sequence
    const sIn = Math.max(pr(t, B.staircase - 0.2, B.staircase + 0.4) * (1 - U.bump(t, B.s2 - 0.1, 0.35) * 0), 0);
    let pose = 'inside', col = BRAND.orange, glow = 0, o = {};
    if (t < B.s3 - 0.3) { pose = 'inside'; o.shade = win(env, t, B.floor - 0.2, B.s3 - 0.2); glow = 0.6 * win(env, t, B.staircase, B.three + 0.4); }
    else if (t < B.s4 - 0.2) { pose = P.stair.pose('inside', 'outside', pr(t, B.s3 - 0.3, B.outside + 0.4)); o.cover = pr(t, B.cover - 0.3, B.cover + 0.3); o.shade = 0; }
    else if (t < B.s5) { const u1 = pr(t, B.s4 - 0.2, B.middle + 0.5), u2 = pr(t, B.split - 0.5, B.split), u3 = pr(t, B.dining + 0.3, B.s5 - 0.1);
      pose = u3 > 0 ? P.stair.pose('middleBad', 'middle', u3) : u2 > 0 ? P.stair.pose('middle', 'middleBad', u2) : P.stair.pose('outside', 'middle', u1);
      const bad = u2 * (1 - u3); col = bad > 0.5 ? RED : TEAL; glow = bad > 0.02 ? bad : u3; }
    else { pose = P.stair.pose('middle', 'inside', pr(t, B.s5 - 0.1, B.s5 + 0.9)); glow = pr(t, B.s5 + 0.4, B.s5 + 1.0) * (1 - pr(t, B.s6, B.s6 + 0.6)); o.store = win(env, t, B.store - 0.2, to); col = BRAND.orange; }
    P.stair.set(sIn, pose, col, glow, o);
    // kitchen–dining path (S2_4)
    const kdA = win(env, t, B.split - 0.6, B.s5 - 0.2); P.zK.set(kdA, kdA); P.zD.set(kdA, kdA);
    const bad = pr(t, B.split - 0.5, B.split) * (1 - pr(t, B.dining + 0.3, B.dining + 1.0));
    P.kd.set(kdA, 1, bad > 0.5 ? RED : TEAL);
    P.boards.stair.set(pr(t, B.rules - 0.1, B.rules + 0.4) * (1 - pr(t, B.s6 + 0.3, B.s6 + 0.7)));
    // the rooms: utility yard with its own door, bedrooms, baths, guest path, storage
    P.yard.set(Math.max(1 - pr(t, from + 0.3, B.staircase), pr(t, B.utility - 0.4, B.utility + 0.5)), win(env, t, B.utility, B.s7));
    P.house.ground.doors[1].open = 0.06 + 0.8 * win(env, t, B.door - 0.3, B.s7);
    P.zCB.set(win(env, t, B.common - 0.2, B.s8), win(env, t, B.common - 0.2, B.s8));
    P.guest.set(pr(t, B.guests - 0.2, B.without + 0.8) * (1 - pr(t, B.s8 + 0.4, B.s8 + 0.9)));
    P.house.ground.doors[3].open = 0.06 + 0.8 * win(env, t, B.common, B.s8);
    P.storage.set(win(env, t, B.wardrobe - 0.2, to), win(env, t, B.loft - 0.2, to));
    P.parking.setCar(0); P.parking.scoot.set(0);
    P.court.set(1);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Layout', from + 0.4);
    const ga = win(env, t, B.decision - 0.3, B.s2 - 0.1) * f;
    gcard(env, ga, 'ONE DECISION SHAPES EVERY ROOM', [['where the staircase goes', INK], ['decide it first', BRAND.orange, pr(t, B.decide - 0.3, B.decide)]], { size: 44 });
    const s1 = win(env, t, B.inside, B.s3 - 0.1) * f;
    chip(env, '1 · inside, near the entrance', [18.7, 14.9, 6.6], s1, LABEL, 24); chip(env, 'private · out of the rain', [18.7, 11.2, 3.2], s1 * pr(t, B.priv, B.priv + 0.3), TEAL, 22);
    chip(env, 'uses floor area', [16.2, 17.6, 0.8], win(env, t, B.floor, B.s3 - 0.1) * f, BRAND.orange, 24);
    const s2 = win(env, t, B.outside + 0.2, B.s4 - 0.1) * f;
    chip(env, '2 · outside, along a side', [22, 17, 9.0], s2, LABEL, 24); chip(env, 'saves space inside', [15, 15, 2.0], s2 * pr(t, B.saves, B.saves + 0.3), TEAL, 22);
    chip(env, 'needs side room + a rain cover', [22, 21.5, 1.0], s2 * pr(t, B.room, B.room + 0.3), BRAND.orange, 22);
    chip(env, '3 · in the middle, as a divider', [11.8, 23, 9.0], win(env, t, B.middle + 0.3, B.split - 0.5) * f, LABEL, 24);
    chip(env, 'splits kitchen from dining', [5.9, 26, 7.5], win(env, t, B.split - 0.2, B.dining + 0.6) * f, RED, 24);
    chip(env, 'kitchen', [6, 33, 1.2], win(env, t, B.split - 0.3, B.s5 - 0.2) * f, LABEL, 22); chip(env, 'dining', [6, 20.5, 1.2], win(env, t, B.split - 0.3, B.s5 - 0.2) * f, LABEL, 22);
    chip(env, 'path kept clear', [11.8, 23, 9.0], win(env, t, B.dining + 0.8, B.s5) * f, TEAL, 24);
    chip(env, 'decided first', [18.7, 14.9, 6.6], win(env, t, B.s5 + 0.6, B.rules) * f, BRAND.orange, 26);
    const la = win(env, t, B.living - 0.1, B.s7 + 0.3) * f;
    chip(env, 'Living', [8, 14, 5.8], la, LABEL); chip(env, 'Kitchen', [6, 30, 5.8], la * pr(t, B.kitchen - 0.1, B.kitchen + 0.2), LABEL);
    chip(env, 'utility yard', [5.5, 37.8, 2.0], win(env, t, B.utility, B.s7 + 0.3) * f, TEAL, 26); chip(env, 'its own door', [4.2, 35.6, 5.6], win(env, t, B.door - 0.1, B.s7) * f, LABEL, 22);
    chip(env, 'washing + drying', [4.3, 38.6, 5.6], win(env, t, B.washing, B.s7) * f, LABEL, 22);
    const ba = win(env, t, B.bedrooms - 0.1, B.s8 + 0.2) * f;
    chip(env, 'Bed 2', [17, 26, 4.8], ba, LABEL); chip(env, 'Bed 1', [17, 32.6, 4.8], ba, LABEL); chip(env, 'attached bath', [11.8, 33.6, 5.6], ba * pr(t, B.attached, B.attached + 0.3), LABEL, 22);
    chip(env, 'common bath', [16.9, 20.7, 5.8], win(env, t, B.common, B.s8 + 0.2) * f, TEAL, 24);
    chip(env, 'guests never cross a bedroom', [9.2, 16.5, 2.4], win(env, t, B.without - 0.2, B.s8 + 0.3) * f, TEAL, 22);
    const sa = win(env, t, B.storage - 0.2, to) * f;
    gcard(env, sa, 'PLAN STORAGE NOW', [['wardrobe walls', INK, pr(t, B.wardrobe - 0.3, B.wardrobe)], ['a loft', INK, pr(t, B.loft - 0.3, B.loft)], ['a store under the stair', TEAL, pr(t, B.store - 0.3, B.store)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['staircase', 'decide', 'first', 'inside', 'floor', 'outside', 'cover', 'middle', 'divider', 'split', 'engineer', 'rules', 'living', 'kitchen', 'utility', 'bedrooms', 'common', 'guests', 'storage', 'wardrobe', 'loft', 'store'] };
};
