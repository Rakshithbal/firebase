// Y45 chapter 2 — Layout (S2_1–S2_5). Rooms rise in a line from the road to the back; a red walking line cuts through bed 1, then the orange
// side passage glows and a teal walk runs along it with branches into the rooms; the passage stretches long (red: a corridor eats space) and
// shortens again; S2_3 chips in the common order (parking + entrance · living · kitchen + dining round the light well · bedrooms at the back);
// S2_4 a dashed upper floor, the bedroom blocks float up, the stair block (red, middle) slides to the side wall (teal), 3D board "G+1? your local
// rules + your engineer's design"; S2_5 the orange service duct rises beside the stacked bath blocks, pipes inside, the access door opens.
// [VERIFY: 2BHK on one floor vs G+1 — engineer; floors allowed — local authority; duct design and access — engineer]. No room sizes.
import { W, gcard, chip, win, buildK, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { line: w('S2_1', 'line'), road: w('S2_1', 'road'), back: w('S2_1', 'back'), move: w('S2_1', 'move'),
    s2: tl.start('S2_2'), passage: w('S2_2', 'passage'), open: w('S2_2', 'open'), nobody: w('S2_2', 'nobody'), bedroom: w('S2_2', 'bedroom'), kitchen: w('S2_2', 'kitchen'), short: w('S2_2', 'short'), long: w('S2_2', 'long'), paid: w('S2_2', 'paid'),
    s3: tl.start('S2_3'), parking: w('S2_3', 'parking'), living: w('S2_3', 'living'), kit: w('S2_3', 'kitchen'), dining: w('S2_3', 'dining'), well: w('S2_3', 'well'), beds: w('S2_3', 'bedrooms'), quiet: w('S2_3', "it's"),
    s4: tl.start('S2_4'), fit: w('S2_4', 'fit'), g1: w('S2_4', 'g1'), below: w('S2_4', 'below'), above: w('S2_4', 'above'), stair: w('S2_4', 'staircase'), wall: w('S2_4', 'wall'), depends: w('S2_4', 'depends'), design: w('S2_4', 'design'),
    s5: tl.start('S2_5'), stack: w('S2_5', 'stack'), duct: w('S2_5', 'duct'), shaft: w('S2_5', 'shaft'), pipes: w('S2_5', 'pipes'), repairs: w('S2_5', 'repairs'), breaking: w('S2_5', 'breaking') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 15, yaw: -0.35 })), HOLD(B.move - 0.3, Object.assign({}, C.wide, { s: 15.5, yaw: -0.5 })),
    HOLD(B.s2 + 0.6, Object.assign({}, C.top, { s: 19, yaw: -0.35, pitch: 0.62, fy: 22 })), HOLD(B.long - 0.3, Object.assign({}, C.top, { s: 19, yaw: -0.2, pitch: 0.62, fy: 23 })),
    HOLD(B.s3 + 0.4, Object.assign({}, C.front, { s: 22, yaw: -0.45, fy: 12 })), HOLD(B.kit - 0.2, Object.assign({}, C.front, { s: 22, yaw: -0.6, fy: 13 })),
    HOLD(B.kit + 1.0, Object.assign({}, C.mid, { s: 22, yaw: -0.5 })), HOLD(B.beds - 0.2, Object.assign({}, C.mid, { s: 22, yaw: -0.4, fy: 26 })),
    HOLD(B.beds + 0.9, Object.assign({}, C.back, { s: 21 })), HOLD(B.s4 + 0.2, Object.assign({}, C.back, { s: 20.5, yaw: -0.25 })),
    HOLD(B.s4 + 1.4, Object.assign({}, C.ghost, { s: 15 })), HOLD(B.stair - 1.2, Object.assign({}, C.ghost, { s: 15.5, yaw: -0.45 })),
    HOLD(B.stair + 0.2, Object.assign({}, C.mid, { s: 22, fx: 13, fy: 15, yaw: -0.75, pitch: 0.92 })), HOLD(B.depends - 0.4, Object.assign({}, C.mid, { s: 22, fx: 13, fy: 15, yaw: -0.55, pitch: 0.92 })),
    HOLD(B.depends + 0.6, P.boardCam(P.boards.g1, { yaw: -0.25, tx: 1260 })), HOLD(B.s5 - 0.3, P.boardCam(P.boards.g1, { yaw: -0.38, tx: 1260 })),
    HOLD(B.s5 + 1.0, Object.assign({}, C.duct, { s: 34, fz: 6, tx: 1200 })), HOLD(to + 0.3, Object.assign({}, C.duct, { s: 35, yaw: -0.65, fz: 6, tx: 1200 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const r0 = B.line - 0.5, dr = Math.max(0.2, (B.back - B.line) / 8);
    P.house.buildIn(t, { slab: [-10, -9], shell: [r0 - 0.4, r0 + 0.6], rooms: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => r0 + i * dr), door: [B.back, B.back + 0.5], window: [B.back - 0.2, B.back + 0.4], landscape: [B.back, B.back + 0.8] });
    P.house.ground.doors.forEach((d) => (d.open = 0.6));
    // walking lines + passage
    P.paths.set(pr(t, B.move - 0.2, B.move + 1.4) * (1 - pr(t, B.passage, B.passage + 0.5)), pr(t, B.passage + 0.2, B.passage + 1.4) * (1 - pr(t, B.s3, B.s3 + 0.6)), pr(t, B.open - 0.2, B.open + 0.8) * (1 - pr(t, B.s3, B.s3 + 0.6)),
      win(env, t, B.move + 0.4, B.passage + 0.3) + win(env, t, B.bedroom - 0.2, B.kitchen + 0.6) * 0.8);
    const lng = pr(t, B.long - 0.3, B.long + 0.3) * (1 - pr(t, B.paid - 0.2, B.paid + 0.5));
    P.passage.set(pr(t, B.passage - 0.3, B.passage + 0.3) * (1 - pr(t, B.s3 + 0.6, B.s3 + 1.2)), 1 - lng, lng > 0.5 ? RED : undefined);
    // the common order: parking first
    P.parking.scoot.set(pr(t, B.parking - 0.4, B.parking + 0.6), 14.5); P.gates.swing(1, pr(t, B.parking - 0.6, B.parking) * (1 - pr(t, B.parking + 1.0, B.parking + 1.6)));
    P.well.set(pr(t, B.well - 0.3, B.well + 0.6) * (1 - pr(t, B.s5 - 0.4, B.s5 + 0.2)));
    // G+1
    P.ghost.set(pr(t, B.g1 - 0.2, B.g1 + 0.6), (1 - 0.6 * pr(t, B.stair - 0.6, B.stair - 0.1)) * (1 - pr(t, B.s5 - 0.6, B.s5)));
    P.upBeds.set(pr(t, B.above - 0.8, B.above - 0.4) * (1 - pr(t, B.stair - 0.6, B.stair - 0.1)), pr(t, B.above - 0.4, B.above + 0.8));
    P.stair.set(pr(t, B.stair - 0.5, B.stair) * (1 - pr(t, B.s5 - 0.6, B.s5)), pr(t, B.wall - 0.4, B.wall + 0.8));
    P.boards.g1.set(pr(t, B.depends - 0.1, B.depends + 0.4) * (1 - pr(t, B.s5 + 0.3, B.s5 + 0.7)));
    // duct + bath stack (the ghost floor returns faintly so the stack reads)
    if (t > B.s5 - 0.2) P.ghost.set(pr(t, B.s5, B.s5 + 0.6), 0.3);
    P.service.set(pr(t, B.duct - 0.4, B.duct + 0.6), pr(t, B.repairs - 0.2, B.repairs + 0.5), pr(t, B.stack - 0.5, B.stack + 0.8), 1);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Layout', from + 0.4);
    chip(env, 'rooms in a line', [10, 24, 6.4], win(env, t, B.line + 0.2, B.move) * f, LABEL, 26);
    chip(env, 'through a bedroom', [11, 29.6, 2], win(env, t, B.move + 0.8, B.passage + 0.2) * f, RED, 24);
    chip(env, 'side passage', [2.8, 23, 1.6], win(env, t, B.passage + 0.2, B.long - 0.2) * f, BRAND.orange, 26);
    chip(env, 'a long corridor eats space', [2.8, 34, 1.6], win(env, t, B.long, B.paid + 0.4) * f, RED, 24);
    const ga = win(env, t, B.nobody - 0.2, B.s3 - 0.2) * f;
    gcard(env, ga, 'ONE SIDE PASSAGE', [['rooms open off it', INK], ['keep it short', BRAND.orange, pr(t, B.short - 0.3, B.short)]], { size: 44 });
    const la = win(env, t, B.parking, B.s4) * f;
    chip(env, 'Parking + entrance', [14, 6, 3.4], la, LABEL); chip(env, 'Living', [10, 14.5, 6.2], la * pr(t, B.living - 0.1, B.living + 0.2), LABEL);
    chip(env, 'Kitchen', [8, 20.2, 6.2], la * pr(t, B.kit - 0.1, B.kit + 0.2), LABEL); chip(env, 'Dining', [7.4, 24.8, 6.2], la * pr(t, B.dining - 0.1, B.dining + 0.2), LABEL);
    chip(env, 'light well', [12.7, 24.75, 9], la * pr(t, B.well - 0.1, B.well + 0.2), BRAND.orange, 26); chip(env, 'Bedrooms · quieter', [10, 34.5, 6.2], la * pr(t, B.beds - 0.1, B.beds + 0.2), LABEL);
    const oa = win(env, t, B.s3 - 0.1, B.s4 - 0.2) * f;
    gcard(env, oa, 'A COMMON ORDER', [['parking + entrance', INK, pr(t, B.parking - 0.2, B.parking + 0.1)], ['living', INK, pr(t, B.living - 0.2, B.living + 0.1)], ['kitchen + dining, round the light well', BRAND.orange, pr(t, B.kit - 0.2, B.kit + 0.1)], ['bedrooms at the back', INK, pr(t, B.beds - 0.2, B.beds + 0.1)]], { size: 40 });
    chip(env, 'bedrooms above', [10, 33, 13.5], win(env, t, B.above + 0.4, B.stair) * f, LABEL); chip(env, 'living + kitchen below', [10, 16, 6.4], win(env, t, B.below, B.stair) * f, LABEL);
    chip(env, 'stair along a side wall', [16.9, 14.5, 7.6], win(env, t, B.wall + 0.6, B.depends + 0.3) * f, TEAL);
    chip(env, 'service duct', [15.85, 23.9, 14.4], win(env, t, B.duct + 0.2, to) * f, BRAND.orange, 26); chip(env, 'baths in one stack', [17.5, 26.5, 10.5], win(env, t, B.stack + 0.4, to) * f, TEAL);
    const da = win(env, t, B.repairs - 0.3, to) * f;
    gcard(env, da, 'REPAIRS', [['from the duct', TEAL], ['not by breaking a bedroom wall', INK, pr(t, B.breaking - 0.3, B.breaking)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['line', 'passage', 'bedroom', 'short', 'corridor', 'parking', 'living', 'kitchen', 'well', 'bedrooms', 'g1', 'staircase', 'depends', 'stack', 'duct', 'repairs'] };
};
