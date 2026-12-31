// Y38 chapter 3 — Duplex (S3_1–S3_5), hero tile switches from house A to house B. The spread footprint (orange slab) shrinks to the duplex
// footprint while A sinks away and B's ground floor rises; a lawn spreads around it (3D sign OPTION B · duplex + garden); S3_2 the orange stair block
// rises beside the living room near the entrance ("the hinge") and a light shaft falls through a skylight down the stair; S3_3 ground-floor chips
// (Living, Dining, Kitchen, Elders' room in teal), a dashed upper floor that solidifies with bedroom blocks + a teal "family lounge" block;
// S3_4 the two bathrooms stack with one glowing pipe line; S3_5 footings + columns glow under a faint second ghost floor.
// [VERIFY: foundation/columns designed for added floors — engineer; number of floors allowed — local authority].
import { W, gcard, chip, win, LABEL, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams, SH = P.SH;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { second: w('S3_1', 'second'), duplex: w('S3_1', 'duplex'), two: w('S3_1', 'two'), smaller: w('S3_1', 'smaller'), less: w('S3_1', 'less'), open: w('S3_1', 'open'),
    s2: tl.start('S3_2'), stair: w('S3_2', 'staircase'), hinge: w('S3_2', 'hinge'), entrance: w('S3_2', 'entrance'), living: w('S3_2', 'living'), half: w('S3_2', 'half'), window: w('S3_2', 'window'), sky: w('S3_2', 'skylight'), light: w('S3_2', 'light'),
    s3: tl.start('S3_3'), down: w('S3_3', 'downstairs'), lv: w('S3_3', 'living'), dining: w('S3_3', 'dining'), kitchen: w('S3_3', 'kitchen'), elders: w('S3_3', 'elders'), up: w('S3_3', 'upstairs'), beds: w('S3_3', 'bedrooms'), lounge: w('S3_3', 'lounge'),
    s4: tl.start('S3_4'), stack: w('S3_4', 'stack'), pipes: w('S3_4', 'pipes'),
    s5: tl.start('S3_5'), add: w('S3_5', 'add'), eng: w('S3_5', 'engineer'), found: w('S3_5', 'foundation'), cols: w('S3_5', 'columns'), floors: w('S3_5', 'floors'), rules: w('S3_5', 'rules') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 13, yaw: -0.45 })), HOLD(B.less - 0.2, Object.assign({}, C.top, { s: 13, yaw: -0.3 })),
    HOLD(B.open + 0.4, Object.assign({}, C.hero, { s: 11.2, yaw: -0.7 })), HOLD(B.s2 + 0.1, Object.assign({}, C.hero, { s: 11.2, yaw: -0.55 })),
    HOLD(B.s2 + 1.3, Object.assign({}, C.stairs, { s: 22, fx: 25, fy: 17 })), HOLD(B.window - 0.3, Object.assign({}, C.stairs, { s: 22, fx: 25, fy: 17, yaw: -0.5 })),
    HOLD(B.window + 0.9, Object.assign({}, C.stairs, { s: 22, fx: 26, fy: 17, pitch: 0.8, fz: 5, yaw: -0.45 })), HOLD(B.s3 - 0.2, Object.assign({}, C.stairs, { s: 22, fx: 26, fy: 17, pitch: 0.8, fz: 5, yaw: -0.6 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.duplex, { s: 16, fz: 2, yaw: -0.4, pitch: 0.95 })), HOLD(B.up - 0.6, Object.assign({}, C.duplex, { s: 16, fz: 2, yaw: -0.55, pitch: 0.95 })),
    HOLD(B.up + 0.6, Object.assign({}, C.duplex, { s: 15, fz: 6 })), HOLD(B.s4 - 0.2, Object.assign({}, C.duplex, { s: 15, fz: 6, yaw: -0.45 })),
    HOLD(B.s4 + 0.8, Object.assign({}, C.duplex, { s: 15, fx: 27, fy: 31, fz: 6, yaw: -1.0, pitch: 0.85, tx: 1200 })), HOLD(B.s5 - 0.2, Object.assign({}, C.duplex, { s: 15, fx: 27, fy: 31, fz: 6, yaw: -1.1, pitch: 0.85, tx: 1200 })),
    HOLD(B.s5 + 1.0, Object.assign({}, C.duplex, { s: 13.5, fz: 8, yaw: -0.55, pitch: 0.92 })), HOLD(to + 0.3, Object.assign({}, C.duplex, { s: 13.5, fz: 8, yaw: -0.35, pitch: 0.92 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.houses.A.build(1 - pr(t, from + 0.3, B.two));
    P.footprint.set(pr(t, B.duplex - 0.3, B.duplex + 0.2) * (1 - pr(t, B.open + 0.2, B.open + 0.8)), pr(t, B.smaller - 0.3, B.smaller + 0.9));
    const kB = pr(t, B.smaller + 0.2, B.open + 0.8); P.houses.B.build(kB);
    // upper floor: hidden until "upstairs", then the dashed ghost solidifies into the real floor
    const up = pr(t, B.beds - 0.3, B.lounge + 0.6); P.houses.B.upper(up);
    P.ghostUp.set(pr(t, B.up - 0.5, B.up), 1 - pr(t, B.lounge, B.lounge + 0.8));
    P.upRooms.set(win(env, t, B.beds - 0.2, B.s4 + 0.2), win(env, t, B.lounge - 0.2, B.s4 + 0.2));
    P.lawn.set(pr(t, B.less, B.open + 1.0)); P.sitOut.set(pr(t, B.open + 0.3, B.open + 0.9)); P.yardB.set(pr(t, B.open + 0.4, B.open + 1.1));
    P.boards.duplex.set(pr(t, B.second - 0.2, B.second + 0.3) * (1 - pr(t, B.s2 - 0.3, B.s2 + 0.1)));
    P.stair.set(pr(t, B.stair - 0.3, B.stair + 0.3), 1, BRAND.orange);
    P.stairLight.set(pr(t, B.sky - 0.3, B.light + 0.3) * (1 - pr(t, B.up - 0.6, B.up)));
    P.eldersB.set(win(env, t, B.elders - 0.2, B.up));
    P.bathStack.set(win(env, t, B.stack - 0.3, B.s5 + 0.6), pr(t, B.pipes - 0.4, B.pipes + 0.6) * (1 - pr(t, B.s5 + 0.2, B.s5 + 0.7)));
    P.explode(win(env, t, B.stack - 0.4, B.s5 + 0.2, 0.7));
    P.columns.set(pr(t, B.cols - 0.3, B.cols + 0.9), pr(t, B.found - 0.3, B.found + 0.5));
    P.ghostFuture.set(pr(t, B.add - 0.3, B.add + 0.5), 0.75 * (1 - pr(t, to - 0.7, to - 0.2)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Option B: duplex', from + 0.4);
    gcard(env, win(env, t, B.two - 0.2, B.s2) * f, 'TWO FLOORS', [['a smaller footprint', INK, pr(t, B.smaller - 0.3, B.smaller)], ['more of the plot left open', BRAND.orange, pr(t, B.open - 0.4, B.open)]], { size: 44 });
    chip(env, 'smaller footprint', [20, 27, 1.2], win(env, t, B.smaller + 0.4, B.open + 0.6) * f, BRAND.orange, 24);
    gcard(env, win(env, t, B.hinge - 0.3, B.s3) * f, 'THE STAIR IS THE HINGE', [['near the entrance, or by the living room', INK, pr(t, B.entrance - 0.3, B.entrance)], ['so it doesn\u2019t cut the house in half', INK, pr(t, B.half - 0.3, B.half)], ['a window or skylight pulls light down', BRAND.orange, pr(t, B.window - 0.3, B.window)]], { size: 40 });
    chip(env, 'stair', [27, 17, 6.4], win(env, t, B.stair + 0.2, B.s3) * f, BRAND.orange, 24); chip(env, 'skylight', [27, 17, 2 * SH + 1.3], win(env, t, B.sky + 0.2, B.s3) * f, '#B8862F');
    const da = win(env, t, B.down, B.up) * f;
    chip(env, 'Living', [14, 20.5, 6.4], da * pr(t, B.lv - 0.1, B.lv + 0.2), LABEL); chip(env, 'Dining', [12.5, 33.5, 6.4], da * pr(t, B.dining - 0.1, B.dining + 0.2), LABEL);
    chip(env, 'Kitchen', [21.5, 33.5, 6.4], da * pr(t, B.kitchen - 0.1, B.kitchen + 0.2), LABEL); chip(env, 'Elders\u2019 room', [27, 23.5, 6.4], da * pr(t, B.elders - 0.1, B.elders + 0.2), TEAL);
    gcard(env, win(env, t, B.down - 0.2, B.s4) * f, 'DOWNSTAIRS · UPSTAIRS', [['shared rooms + one for elders', INK], ['main bedrooms upstairs', INK, pr(t, B.beds - 0.3, B.beds)], ['a small family lounge', TEAL, pr(t, B.lounge - 0.3, B.lounge)]], { size: 42 });
    const ua = win(env, t, B.beds + 0.3, B.s4) * f; chip(env, 'Bedrooms', [21.5, 34, SH + 6.0], ua, LABEL); chip(env, 'Family lounge', [12.5, 19, SH + 6.0], ua * pr(t, B.lounge, B.lounge + 0.3), TEAL);
    chip(env, 'baths stacked', [29, 30, SH + 10.6], win(env, t, B.stack, B.s5) * f, TEAL); chip(env, 'pipes run straight down', [33.5, 32.2, 3.2], win(env, t, B.pipes, B.s5) * f, TEAL, 22);
    gcard(env, win(env, t, B.add - 0.2, to) * f, 'MAY ADD A FLOOR LATER?', [['tell your engineer now', INK, pr(t, B.eng - 0.3, B.eng)], ['foundation + columns: designed day one', INK, pr(t, B.found - 0.3, B.found)], ['[floors allowed: your local rules]', BRAND.orange, pr(t, B.rules - 0.6, B.rules - 0.2)]], { size: 40 });
    chip(env, 'future floor?', [20, 27, 2 * SH + 6], win(env, t, B.add + 0.4, to - 0.4) * f, '#2F5F92');
  }
  return { from, to, keys, update, draw, words: ['duplex', 'smaller', 'open', 'staircase', 'hinge', 'skylight', 'elders', 'upstairs', 'lounge', 'stack', 'pipes', 'engineer', 'foundation', 'columns', 'rules'] };
};
