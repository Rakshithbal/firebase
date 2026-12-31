// Y28 chapter 3 — Rental option (S3_1–S3_5). Split view for the whole chapter: option A (left) gets a sand "rental floor" ghost above the family
// home; option B (right) gets a smaller sand rental unit at the front of the ground floor. 3D board "a rental works with: entry · services · structure".
// One: entry — B's orange side passage + arrow (family to the back), the tenant's own front door; A's stair block near the gate + "own entry" arrow.
// Two: services — B's two meter boxes + two service lines glow teal. Three: structure — A's footings + columns glow under the dashed rental floor.
// Privacy — a slatted screen slides in on B between the family kitchen window and the tenant's door; B's sit-out turns teal (the rental's own open
// space); 3D board "watch next: rental floor videos". [VERIFY: separate connections; foundation/columns for an extra floor; rental unit + stair
// allowed on the plot / in the setback — local authority / utilities / engineer].
import { W, gcard, chip, chip2, win, SPLIT, on2, LABEL, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, P2 } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { earn: w('S3_1', 'earn'), two: w('S3_1', 'two'), above: w('S3_1', 'above'), smaller: w('S3_1', 'smaller'), ground: w('S3_1', 'ground'), behind: w('S3_1', 'behind'), three: w('S3_1', 'three'), works: w('S3_1', 'works'),
    s2: tl.start('S3_2'), entry: w('S3_2', 'entry'), door: w('S3_2', 'door'), through: w('S3_2', 'through'), front: w('S3_2', 'front'), passage: w('S3_2', 'passage'), stair: w('S3_2', 'staircase'), gate: w('S3_2', 'gate'),
    s3: tl.start('S3_3'), water: w('S3_3', 'water'), each: w('S3_3', 'each'), allowed: w('S3_3', 'allowed'),
    s4: tl.start('S3_4'), later: w('S3_4', 'later'), found: w('S3_4', 'foundation'), columns: w('S3_4', 'columns'), day: w('S3_4', 'day'), eng: w('S3_4', 'engineer'),
    s5: tl.start('S3_5'), priv: w('S3_5', 'privacy'), windows: w('S3_5', 'windows'), tdoor: w('S3_5', 'door'), space: w('S3_5', 'space'), feel: w('S3_5', 'private'), detail: w('S3_5', 'detail'), videos: w('S3_5', 'videos') };
  const B2 = (c) => on2(env, c);
  const keys = [HOLD(from + 0.8, Object.assign({}, SPLIT, { yaw: -0.4 })), HOLD(B.above - 0.3, Object.assign({}, SPLIT, { yaw: -0.25 })), HOLD(B.works - 0.6, Object.assign({}, SPLIT, { yaw: -0.15 })),
    HOLD(B.works + 0.6, P.boardCam(P.boards.three, { yaw: 0.05 })), HOLD(B.s2 + 0.6, P.boardCam(P.boards.three, { yaw: -0.08 })),
    HOLD(B.door + 0.2, B2(Object.assign({}, C.front, { s: 15, fy: 14, yaw: -0.55 }))), HOLD(B.passage + 0.4, B2(Object.assign({}, C.front, { s: 15, fy: 18, yaw: -0.75 }))),
    HOLD(B.stair + 0.6, Object.assign({}, C.stairs, { s: 17, fy: 12, yaw: -0.5 })), HOLD(B.s3 - 0.2, Object.assign({}, C.stairs, { s: 17, fy: 12, yaw: -0.35 })),
    HOLD(B.s3 + 0.9, B2(Object.assign({}, C.gate, { fx: 20, s: 22, yaw: -0.45 }))), HOLD(B.s4 - 0.2, B2(Object.assign({}, C.gate, { fx: 21, s: 21, yaw: -0.6, fy: 7 }))),
    HOLD(B.s4 + 0.9, Object.assign({}, C.ghost, { s: 12.5, pitch: 0.95 })), HOLD(B.s5 - 0.2, Object.assign({}, C.ghost, { s: 12.5, pitch: 0.95, yaw: -0.4 })),
    HOLD(B.s5 + 0.9, B2(Object.assign({}, C.front, { s: 25, fx: 8, fy: 14, yaw: 0.45, pitch: 0.9, tx: 1200 }))), HOLD(B.detail - 0.4, B2(Object.assign({}, C.front, { s: 25, fx: 8, fy: 14, yaw: 0.3, pitch: 0.9, tx: 1200 }))),
    HOLD(B.videos - 0.2, B2(P2.boardCam(P2.boards.rentvid, { s: 38, yaw: -0.1, tx: 1180, ty: 500 }))), HOLD(to + 0.3, B2(P2.boardCam(P2.boards.rentvid, { s: 39, yaw: 0.05, tx: 1180, ty: 500 })))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    env.split(pr(t, from - 0.2, from + 1.0));
    P.ghost.set(pr(t, B.above - 0.4, B.above + 0.5), 1 - pr(t, B.s5 - 0.2, B.s5 + 0.6), '#7FB2E5');
    P2.rentalUnit.set(pr(t, B.smaller - 0.3, B.ground + 0.2), 1 - 0.5 * pr(t, B.s5, B.s5 + 0.6));
    P.boards.three.set(pr(t, B.three - 0.2, B.three + 0.4) * (1 - pr(t, B.s2 + 1.0, B.s2 + 1.4)));
    P2.tenantDoorArrow.set(pr(t, B.door - 0.3, B.door + 0.6));
    P2.passage.set(pr(t, B.passage - 0.4, B.passage + 0.2), 1 - 0.5 * pr(t, B.s3, B.s3 + 0.6)); P2.passArrow.set(pr(t, B.passage - 0.1, B.passage + 0.9) * (1 - pr(t, B.s3, B.s3 + 0.4)));
    const ef = 1 - pr(t, B.s4 - 0.2, B.s4 + 0.4); P.stair.set(pr(t, B.stair - 0.3, B.stair + 0.2) * ef, 1, BRAND.orange); P.entryArrow.set(pr(t, B.gate - 0.4, B.gate + 0.5) * ef);
    P2.meters.set(pr(t, B.s3 - 0.1, B.s3 + 0.5), 1, pr(t, B.water - 0.2, B.water + 0.4)); P2.service.set(pr(t, B.water, B.each + 0.8), 0.5);
    const cf = 1 - pr(t, B.s5 - 0.2, B.s5 + 0.5); P.columns.set(pr(t, B.columns - 0.3, B.columns + 0.9) * cf, pr(t, B.found - 0.4, B.found + 0.5) * cf, pr(t, B.day, B.day + 0.5) > 0.5 ? TEAL : BRAND.orange);
    P2.privacy.set(pr(t, B.windows - 0.3, B.tdoor + 0.4)); P2.rentalSpace.set(pr(t, B.space - 0.3, B.space + 0.4));
    P2.boards.rentvid.set(pr(t, B.videos - 0.6, B.videos));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'The rental option', from + 0.4);
    const oa = win(env, t, B.two, B.works - 0.4) * f;
    gcard(env, oa, 'TWO COMMON WAYS', [['a rental floor above your home', INK, pr(t, B.above - 0.4, B.above)], ['a smaller rental unit on the ground floor', INK, pr(t, B.smaller - 0.4, B.smaller)]], { size: 40 });
    chip(env, 'rental floor', [15, 30, 13.5], win(env, t, B.above + 0.2, B.works - 0.4) * f, '#2F5F92', 24); chip2(env, 'rental unit', [15, 14.5, 6.5], win(env, t, B.ground, B.works - 0.4) * f, '#2F5F92', 24);
    const ea = win(env, t, B.entry - 0.2, B.s3) * f;
    gcard(env, ea, 'ONE · A SEPARATE ENTRY', [['tenants reach their own door', INK], ['without walking through your home', INK, pr(t, B.through - 0.3, B.through)]], { size: 40 });
    chip2(env, 'tenant\u2019s own door', [12.5, 4, 2.4], win(env, t, B.door + 0.3, B.passage) * f, '#2F5F92'); chip2(env, 'side passage', [28.5, 16, 2.4], win(env, t, B.passage, B.s3) * f, BRAND.orange, 26);
    chip(env, 'stair near the gate', [24.5, 14.6, 7.2], win(env, t, B.stair + 0.2, B.s3) * f, BRAND.orange, 24); chip(env, 'own entry', [24.5, 1.5, 2.6], win(env, t, B.gate + 0.3, B.s3) * f, LABEL);
    const sa = win(env, t, B.s3, B.s4) * f;
    gcard(env, sa, 'TWO · SEPARATE SERVICES', [['water · electricity · drainage', INK, pr(t, B.water - 0.3, B.water)], ['planned early, for each home', INK, pr(t, B.each - 0.3, B.each)], ['[if separate connections are allowed]', BRAND.orange, pr(t, B.allowed - 0.4, B.allowed)]], { size: 38 });
    chip2(env, 'two meters', [18.8, 2.0, 5.4], win(env, t, B.water, B.s4) * f, TEAL);
    const ta = win(env, t, B.s4, B.s5) * f;
    gcard(env, ta, 'THREE · THE STRUCTURE', [['foundation + columns', INK, pr(t, B.found - 0.3, B.found)], ['designed for it from day one', INK, pr(t, B.day - 0.3, B.day)], ['[confirm with your engineer]', BRAND.orange, pr(t, B.eng - 0.4, B.eng)]], { size: 40 });
    const pa = win(env, t, B.priv - 0.2, B.videos - 0.6) * f;
    gcard(env, pa, 'PRIVACY', [['windows not facing the tenant\u2019s door', INK, pr(t, B.windows - 0.3, B.windows)], ['the rental\u2019s own open space', TEAL, pr(t, B.space - 0.3, B.space)]], { size: 40 });
    chip2(env, 'privacy screen', [6.6, 17.4, 6.6], win(env, t, B.tdoor, B.videos - 0.6) * f, LABEL); chip2(env, 'own open space', [6.5, 13, 1.2], win(env, t, B.space + 0.2, B.videos - 0.6) * f, TEAL);
  }
  return { from, to, keys, update, draw, words: ['earn', 'entry', 'passage', 'staircase', 'services', 'structure', 'engineer', 'privacy', 'videos'] };
};
