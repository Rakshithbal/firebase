// Y28 chapter 2 — Family layout (S2_1–S2_6). Rooms rise in a line from the gate (sit-out · living · kitchen + dining · bedrooms) with chips;
// the car rolls into the front strip; the courtyard sun shaft lights the middle; side windows + cross-breeze arrows, then a neighbour block rises
// on the right and those windows/arrows grey out while the courtyard stays lit; S2_5 a dashed upper floor, the bedroom blocks float up, the
// ground-floor elders' room glows teal, the stair block (red, in the middle) slides to the side wall (teal); S2_6 the 3D board "test it on paper".
// [VERIFY: bedrooms that fit; floors allowed; openings in walls facing a side boundary — engineer / local authority]. No room sizes.
import { W, gcard, chip, win, buildK, LABEL, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { depth: w('S2_1', 'depth'), line: w('S2_1', 'line'), gate: w('S2_1', 'gate'), park: w('S2_1', 'parking'), sit: w('S2_1', 'sitout'), living: w('S2_1', 'living'),
    s2: tl.start('S2_2'), kitchen: w('S2_2', 'kitchen'), dining: w('S2_2', 'dining'), court: w('S2_2', 'courtyard'), shaft: w('S2_2', 'shaft'), sun: w('S2_2', 'sun'), centre: w('S2_2', 'centre'),
    s3: tl.start('S2_3'), side: w('S2_3', 'side'), open: w('S2_3', 'open'), breeze: w('S2_3', 'crossbreeze'), neigh: w('S2_3', 'neighbour'), bound: w('S2_3', 'boundary'), rely: w('S2_3', 'rely'), lean: w('S2_3', 'lean'), court2: w('S2_3', 'courtyard'),
    s4: tl.start('S2_4'), beds: w('S2_4', 'bedrooms'), quiet: w('S2_4', 'quiet'),
    s5: tl.start('S2_5'), two: w('S2_5', 'two'), up: w('S2_5', 'upstairs'), elders: w('S2_5', 'elders'), stair: w('S2_5', 'staircase'), sidew: w('S2_5', 'side'), cut: w('S2_5', 'cut'),
    s6: tl.start('S2_6'), paper: w('S2_6', 'paper'), eng: w('S2_6', 'engineer') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.front, { s: 17, yaw: -0.35, fy: 12 })), HOLD(B.living + 0.2, Object.assign({}, C.front, { s: 17, yaw: -0.55, fy: 14 })),
    HOLD(B.s2 + 0.6, Object.assign({}, C.mid, { s: 20 })), HOLD(B.s3 - 0.3, Object.assign({}, C.mid, { s: 20, yaw: -0.35 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.right)), HOLD(B.lean - 0.3, Object.assign({}, C.right, { yaw: -0.85 })), HOLD(B.s4 - 0.2, Object.assign({}, C.right, { yaw: -0.8, fy: 33 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.back, { s: 19 })), HOLD(B.s5 + 0.1, Object.assign({}, C.back, { s: 18.5, yaw: -0.25 })),
    HOLD(B.s5 + 1.3, Object.assign({}, C.ghost, { s: 13.5 })), HOLD(B.stair - 1.4, Object.assign({}, C.ghost, { s: 14, yaw: -0.45 })),
    HOLD(B.stair - 0.1, Object.assign({}, C.stairs, { s: 17, fx: 18, fy: 18, pitch: 0.9 })), HOLD(B.s6 - 0.2, Object.assign({}, C.stairs, { s: 17, fx: 19, fy: 17, yaw: -0.55, pitch: 0.9 })),
    HOLD(B.s6 + 0.9, P.boardCam(P.boards.bedrooms, { yaw: -0.25, tx: 1260 })), HOLD(to + 0.3, P.boardCam(P.boards.bedrooms, { yaw: -0.38, tx: 1260 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const r0 = B.sit - 0.4, rL = B.living - 0.3, rK = B.kitchen - 0.3, rB = B.beds - 0.3;
    P.house.buildIn(t, { slab: [-10, -9], shell: [B.line - 0.2, B.line + 0.8], rooms: [r0, rL, rL + 0.1, rK, B.dining - 0.3, B.court - 0.3, rK + 0.3, rK + 0.4, rB, rB + 0.1, rB + 0.15, rB + 0.2], door: [rB + 0.6, rB + 1.1], window: [B.side - 0.4, B.side + 0.2], landscape: [B.court - 0.2, B.court + 0.6] });
    P.parking.setCar(pr(t, B.park - 0.3, B.park + 0.9)); P.gates.swing(1, pr(t, B.park - 0.6, B.park) * (1 - pr(t, B.park + 1.0, B.park + 1.6)));
    P.court.set(pr(t, B.court - 0.2, B.court + 0.7));
    P.breeze.set(pr(t, B.breeze - 0.4, B.breeze + 0.6) * (1 - pr(t, B.s4, B.s4 + 0.5)), pr(t, B.rely - 0.3, B.rely + 0.3));
    P.neighbour.set(pr(t, B.neigh - 0.2, B.bound + 0.3) * (1 - pr(t, B.s5 + 0.4, B.s5 + 1.0)));
    P.greyWin.set(pr(t, B.rely - 0.3, B.rely + 0.3) * (1 - pr(t, B.s5 + 0.4, B.s5 + 1.0)));
    P.ghost.set(pr(t, B.two - 0.2, B.two + 0.6), (1 - 0.7 * pr(t, B.stair - 0.6, B.stair - 0.1)) * (1 - pr(t, B.s6 + 0.3, B.s6 + 0.9)));
    P.upBeds.set(pr(t, B.up - 0.6, B.up - 0.2) * (1 - pr(t, B.stair - 0.6, B.stair - 0.1)), pr(t, B.up - 0.2, B.up + 1.0));
    P.elders.set(pr(t, B.elders - 0.3, B.elders + 0.3), 1 - pr(t, B.s6 + 0.3, B.s6 + 0.9));
    P.stair.set(pr(t, B.stair - 0.4, B.stair + 0.1) * (1 - pr(t, to - 0.6, to)), pr(t, B.sidew - 0.2, B.sidew + 1.0));
    P.boards.bedrooms.set(pr(t, B.s6 + 0.3, B.s6 + 0.8));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Family layout', from + 0.4);
    const ga = win(env, t, B.line, B.s3) * f;
    gcard(env, ga, 'IN A LINE FROM THE GATE', [['parking + sit-out', INK, pr(t, B.park - 0.2, B.park + 0.1)], ['living room', INK, pr(t, B.living - 0.2, B.living + 0.1)], ['kitchen + dining, round a courtyard', BRAND.orange, pr(t, B.kitchen - 0.2, B.kitchen + 0.1)]], { size: 42 });
    const la = win(env, t, B.sit, B.s3) * f;
    chip(env, 'Sit-out', [6.5, 15, 6.2], la, LABEL); chip(env, 'Living', [16, 14.6, 6.2], la * pr(t, B.living - 0.1, B.living + 0.2), LABEL);
    chip(env, 'Kitchen', [6.5, 27, 6.2], la * pr(t, B.kitchen - 0.1, B.kitchen + 0.2), LABEL); chip(env, 'Dining', [21, 21.5, 6.2], la * pr(t, B.dining - 0.1, B.dining + 0.2), LABEL);
    chip(env, 'courtyard', [14.5, 27.5, 7.5], win(env, t, B.court, B.s4) * f, BRAND.orange, 26); chip(env, 'sun + air', [14.5, 27.5, 13], win(env, t, B.sun, B.s3) * f, '#B8862F');
    chip(env, 'side windows', [27, 28, 6.4], win(env, t, B.side, B.neigh) * f, '#2F5F92'); chip(env, 'cross-breeze', [-1, 40, 4.4], win(env, t, B.breeze, B.neigh) * f, '#2F5F92');
    chip(env, 'neighbour builds up', [31.7, 29, 13], win(env, t, B.neigh + 0.3, B.s4) * f, '#5B6676');
    const na = win(env, t, B.rely - 0.2, B.s4) * f; gcard(env, na, 'SIDE WINDOWS', [['don\u2019t rely on them', INK], ['lean on the courtyard', BRAND.orange, pr(t, B.lean - 0.3, B.lean)]], { size: 44 });
    chip(env, 'Bedrooms · quiet', [15, 41, 6.4], win(env, t, B.beds, B.s5) * f, LABEL);
    chip(env, 'bedrooms upstairs', [15, 40, 14], win(env, t, B.up + 0.4, B.stair) * f, LABEL); chip(env, 'elders\u2019 room below', [23, 28.5, 6.6], win(env, t, B.elders, B.s6) * f, TEAL);
    chip(env, 'stair on a side wall', [24.5, 14.6, 6.8], win(env, t, B.sidew + 0.6, B.s6) * f, TEAL);
    const ta = win(env, t, B.s6 + 0.1, to) * f;
    gcard(env, ta, 'HOW MANY BEDROOMS FIT?', ['depends on your buildable area', 'and the floors allowed', ['[confirm with your engineer]', BRAND.orange, pr(t, B.eng - 0.5, B.eng)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['gate', 'living', 'courtyard', 'shaft', 'crossbreeze', 'neighbour', 'bedrooms', 'elders', 'staircase', 'engineer'] };
};
