// Y65 chapter 4 — Exterior paint (S4_1–S4_6). The outer face under sun (a sun on an arc) and rain ("sun · heat · every monsoon"); S4_2 the
// road-side half (interior paint used outside) streaks, grows dark algae patches and flakes (red), the back half (exterior paint, the exterior
// tin beside it) stays clean (teal); S4_3 a hairline crack glows orange, gets filled, a roller passes over it; S4_4 water beads on the parapet,
// the sunshade and the window ledge, each ringed in orange; S4_5 a calendar board: a dry stretch shaded teal, the rains greyed (no months);
// S4_6 a quote board fills three lines (paint type · primer · number of coats). [VERIFY: exterior vs interior paint outside; algae / fungus
// resistance; filling cracks first; water-prone spots; painting dry, before the monsoon — painter / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.at, E = C.ext;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { sun: w('S4_1', 'sun'), heat: w('S4_1', 'heat'), monsoon: w('S4_1', 'monsoon'), s2: tl.start('S4_2'), ext: w('S4_2', 'exterior'), rain: w('S4_2', 'rain'), algae: w('S4_2', 'algae'), dark: w('S4_2', 'dark'), rains: w('S4_2', 'rains'),
    s3: tl.start('S4_3'), cracks: w('S4_3', 'cracks'), filled: w('S4_3', 'filled'), behind: w('S4_3', 'behind'), s4: tl.start('S4_4'), parapets: w('S4_4', 'parapets'), sunshades: w('S4_4', 'sunshades'), ledges: w('S4_4', 'ledges'), care: w('S4_4', 'care'),
    s5: tl.start('S4_5'), dry: w('S4_5', 'dry'), before: w('S4_5', 'before'), monsoon2: w('S4_5', 'monsoon'), s6: tl.start('S4_6'), type: w('S4_6', 'type'), primer: w('S4_6', 'primer'), coats: w('S4_6', 'coats'), quote: w('S4_6', 'quote') };
  const exT = C.tins[2];
  const keys = [HOLD(from + 0.6, cam(K.ext, { s: 26, yaw: -1.05, fz: 7 })), HOLD(B.s2 + 0.1, cam(K.ext, { s: 38, yaw: -1.3 })), HOLD(B.algae - 0.3, cam(K.ext, { s: 50, yaw: -1.4, fy: 22.5, fz: 4.6 })),
    HOLD(B.s3 + 0.1, cam(K.extClose, { fy: 30.2 })), HOLD(B.s4 + 0.1, cam(K.ext, { s: 40, yaw: -1.15, fy: 27, fz: 6.5, pitch: 1.08 })),
    HOLD(B.s5 + 0.1, cam(K.ext, { s: 72, yaw: -1.42, fx: 27.2, fy: 12.6, fz: 3.4, pitch: 1.22, tx: 1180 })), HOLD(B.s6 + 0.1, cam(K.ext, { s: 74, yaw: -1.48, fx: 27.2, fy: 35, fz: 3.2, pitch: 1.22, tx: 1180 })), HOLD(to + 0.4, cam(K.ext, { s: 72, yaw: -1.4, fx: 27.2, fy: 35, fz: 3.2, pitch: 1.22, tx: 1180 }))];
  const inWin = (t) => t >= from && t < to;
  const win = (t, a, b) => P(t, a - 0.2, a + 0.3) * (1 - P(t, b - 0.3, b + 0.1));
  function update(t) {
    if (!inWin(t)) return;
    C.walls.set({ store: { kind: 'dist', paint: 1 }, child: { kind: 'emul', paint: 1 }, bath: { kind: 'bath', paint: 1, tiles: 1 } });
    const rainA = P(t, B.monsoon - 0.6, B.monsoon) * (1 - P(t, B.s3 - 0.4, B.s3)) + win(t, B.s4 - 0.2, B.s5);
    C.weather.set({ cloud: P(t, B.heat, B.monsoon) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.3)), rain: rainA, sun: win(t, B.sun - 0.4, B.s2 + 1), sunArc: P(t, B.sun - 0.4, B.monsoon + 0.5), t });
    env.rain(0.6 * rainA);
    const bad = P(t, B.s2, B.rains); E.set({ streak: P(t, B.s2 + 0.2, B.ext + 0.2), algae: P(t, B.algae - 0.3, B.dark + 0.3), flake: P(t, B.dark, B.rains + 0.3), hiBad: win(t, B.s2 + 0.3, B.s3) * 0.9,
      good: win(t, B.ext - 0.2, B.s3), crack: P(t, B.cracks - 0.3, B.cracks + 0.2), fill: P(t, B.filled - 0.2, B.filled + 0.3), roll: P(t, B.filled + 0.5, B.behind + 0.4) });
    C.roller.set({ a: win(t, B.filled + 0.3, B.s4), u: P(t, B.filled + 0.5, B.behind + 0.4) });
    exT.set({ show: 1, x: 26.6, y: 29.4, ring: win(t, B.ext, B.s3), t }); C.tins[0].set({ show: 1, t }); C.tins[1].set({ show: 1, t });
    C.spots.set({ beads: { parapet: P(t, B.parapets - 0.3, B.parapets + 0.3), sunshade: P(t, B.sunshades - 0.3, B.sunshades + 0.3), ledge: P(t, B.ledges - 0.3, B.ledges + 0.3) },
      rings: { parapet: win(t, B.parapets, B.s5), sunshade: win(t, B.sunshades, B.s5), ledge: win(t, B.ledges, B.s5) } });
    C.calendar.set(P(t, B.s5 - 0.3, B.s5 + 0.5)); const k = P(t, B.dry - 0.2, B.before + 0.3); C.calendar.redraw('c' + Math.round(k * 20), k);
    C.quoteC.set(P(t, B.s6 - 0.3, B.s6 + 0.5)); const n = [B.type, B.primer, B.coats].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0); C.quoteC.redraw('q' + Math.round(n * 20), n);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Exterior paint', from + 0.4);
    note(env, win(t, from + 0.8, B.s2), 'OUTSIDE WALLS', [['a harder life', INK], ['sun · heat · every monsoon', '#FFB37E', P(t, B.heat - 0.3, B.heat)]], { w: 600 });
    chip(env, 'interior paint outside', E.badAt, win(t, B.s2 + 0.3, B.algae), RED, 40, 24);
    chip(env, 'exterior paint', E.goodAt, win(t, B.ext, B.s3), TEAL, 20, 26);
    chip(env, 'algae + fungus patches', [A.HX1 + 0.1, 21.6, A.ZF + 1.3], win(t, B.algae + 0.2, B.s3), RED, 0, 24);
    note(env, win(t, B.rain - 0.2, B.s3), 'EXTERIOR PAINT', [['made for rain and sun', TEAL], ['many resist algae + fungus', INK, P(t, B.algae - 0.3, B.algae)]], { w: 620 });
    chip(env, 'hairline crack', E.crackAt, win(t, B.cracks, B.filled), BRAND.orange, 40, 24);
    note(env, win(t, B.filled - 0.3, B.s4), 'THE SURFACE', [['fill cracks before painting', TEAL], ['or water gets in behind', INK, P(t, B.behind - 0.4, B.behind)]], { w: 600 });
    const S = C.spots.at;
    chip(env, 'parapet', S.parapet, win(t, B.parapets, B.s5), BRAND.orange, 40, 24);
    chip(env, 'sunshade', S.sunshade, win(t, B.sunshades, B.s5), BRAND.orange, 40, 24);
    chip(env, 'window ledge', S.ledge, win(t, B.ledges, B.s5), BRAND.orange, -50, 24);
    note(env, win(t, B.care - 0.6, B.s5), 'WHERE WATER SITS', [['needs extra care', BRAND.orange]], { w: 560 });
    note(env, win(t, B.s5, B.s6), 'TIMING', [['paint when the wall is dry', TEAL], ['before the rains, not in the monsoon', INK, P(t, B.before - 0.3, B.before)]], { w: 680 });
    note(env, P(t, B.s6 - 0.1, B.s6 + 0.3) * f, 'ASK FOR IT IN WRITING', [['paint type · primer · coats', INK]], { w: 620 });
  }
  return { from, to, keys, update, draw, words: ['sun', 'heat', 'monsoon', 'interior', 'exterior', 'algae', 'fungus', 'cracks', 'filled', 'parapets', 'sunshades', 'ledges', 'care', 'timing', 'dry', 'rains', 'type', 'primer', 'coats', 'quote'] };
};
