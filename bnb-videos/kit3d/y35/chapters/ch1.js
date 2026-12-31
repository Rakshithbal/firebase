// Y35 chapter 1 — Terrace (S1_1–S1_10). The terrace zone glows; sun + rain (S1_1); the sun crosses, the slab breathes (heats → expands,
// cools → shrinks) and a small red crack opens in the parapet, "often flexible" (S1_2). Then the types arrive one at a time and each lays its
// sample strip: tin + brush → seamless teal skin · roll → sheet with a sealed overlap · dark tin + roll → bitumen-based, a protective layer slides
// over · two-part buckets → cement-based coat · a layer of bricks (traditional layered method) · a bright reflective coat that bounces the sun
// arrows away (the orange idea). S1_9 three questions (walk on it? · tiled or open? · how hot?), S1_10 "ask your engineer to match the type".
// [VERIFY: flexibility for thermal movement; plain descriptions of each type; brickbat coba; heat-reflective coats — engineer]
import { W, chip, note, TEAL, GREY, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), T = C.terrace, RF = C.at.RF;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { sun: w('S1_1', 'sun'), rain: w('S1_1', 'rain'), s2: tl.start('S1_2'), heats: w('S1_2', 'heats'), cools: w('S1_2', 'cools'), moves: w('S1_2', 'moves'), flex: w('S1_2', 'flexible'),
    s3: tl.start('S1_3'), liq: w('S1_3', 'brushed'), skin: w('S1_3', 'seamless'), s4: tl.start('S1_4'), seal: w('S1_4', 'sealed'), s5: tl.start('S1_5'), prot: w('S1_5', 'protective'), dmg: w('S1_5', 'damage'),
    s6: tl.start('S1_6'), bond: w('S1_6', 'bond'), less: w('S1_6', 'less'), s7: tl.start('S1_7'), trad: w('S1_7', 'traditional'), coba: w('S1_7', 'coba'), s8: tl.start('S1_8'), refl: w('S1_8', 'heatreflective'), cool: w('S1_8', 'cooler'),
    s9: tl.start('S1_9'), walk: w('S1_9', 'walk'), tiled: w('S1_9', 'tiled'), hot: w('S1_9', 'hot'), s10: tl.start('S1_10'), match: w('S1_10', 'match') };
  if (B.refl === B.s8) B.refl = B.s8 + 0.6;
  // a product rides along to its strip's front end while it lays the strip; it leaves when the next type arrives
  const LAY = [['tin', B.s3 + 0.9, B.s4], ['roll', B.s4 - 0.1, B.s5], ['dark', B.s5 - 0.1, B.s6], ['pair', B.s6 - 0.1, B.s7]];
  const stripT = [[B.liq, B.skin + 0.6], [B.s4 + 0.4, B.seal + 0.3], [B.s5 + 0.5, B.s5 + 2.0], [B.s6 + 0.6, B.bond + 0.4], [B.trad - 0.2, B.coba + 0.4], [B.refl - 0.3, B.refl + 0.8]];
  const keys = [HOLD(from + 0.6, cam(K.terrace, { s: 26, yaw: -0.4 })), HOLD(B.s2 + 0.2, cam(K.terrace, { s: 30, yaw: -0.2, pitch: 0.95, fx: 15, fy: 20, fz: RF + 1.5, tx: 1060 })),
    HOLD(B.moves - 0.4, cam(K.terrace, { s: 74, yaw: -0.3, pitch: 1.16, fx: 8.8, fy: 13.7, fz: RF + 0.8, tx: 1180, ty: 560 })),
    HOLD(B.s3 + 0.3, cam(K.terraceC, { fx: 9.6, fy: 20, s: 52, yaw: -0.25, pitch: 0.8 })), HOLD(B.s5 + 0.2, cam(K.terraceC, { fx: 13.4, fy: 20, s: 52, yaw: -0.12, pitch: 0.8 })),
    HOLD(B.s7 + 0.2, cam(K.terraceC, { fx: 18.4, fy: 20, s: 50, yaw: 0.05, pitch: 0.8 })), HOLD(B.s8 + 0.1, cam(K.terrace, { fx: 19, fy: 22, fz: RF + 4.5, s: 38, yaw: 0.12, pitch: 0.95, ty: 520 })),
    HOLD(B.s9 + 0.3, cam(K.terrace, { s: 27, yaw: -0.25 })), HOLD(B.s10 + 0.2, cam(K.house, { s: 18, yaw: -0.2 })), HOLD(to + 0.5, cam(K.house, { s: 18.5, yaw: -0.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.zones.set([P(t, from + 0.4, from + 1.0) * (1 - P(t, B.sun, B.sun + 0.8))]);
    const sunA = P(t, B.sun - 0.3, B.sun + 0.3) * (1 - P(t, B.flex, B.flex + 0.6)) + P(t, B.refl - 0.6, B.refl) * (1 - P(t, B.s9, B.s9 + 0.6));
    const arc = t < B.s8 - 1 ? 0.15 + 0.7 * P(t, B.s2, B.cools + 0.5) : 0.53;
    env.rain(P(t, B.rain - 0.4, B.rain + 0.2) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.6)));
    const breathe = Math.sin(Math.PI * P(t, B.heats - 0.2, B.cools + 0.6)) - 0.6 * Math.sin(Math.PI * P(t, B.cools + 0.2, B.moves + 0.8));
    T.breathe(breathe);
    C.sky.set({ sun: sunA, arc, expand: P(t, B.heats - 0.2, B.heats + 0.3) * (1 - P(t, B.cools - 0.3, B.cools)), shrink: P(t, B.cools - 0.1, B.cools + 0.3) * (1 - P(t, B.flex - 0.3, B.flex)),
      rayIn: P(t, B.refl, B.refl + 0.5) * (1 - P(t, B.s9 - 0.3, B.s9)), rayOut: P(t, B.cool - 0.6, B.cool - 0.1) * (1 - P(t, B.s9 - 0.3, B.s9)) });
    C.crack.set(P(t, B.moves - 0.3, B.moves + 0.6) * (1 - P(t, B.s3 - 0.4, B.s3)));
    T.strips(stripT.map(([a, b]) => P(t, a, b)));
    T.protect(P(t, B.prot - 0.2, B.prot + 0.9));
    LAY.forEach(([k, a, b], i) => { const p = P(t, a, a + 0.5) * (1 - P(t, b - 0.2, b + 0.2)); const m = T.strip(i); C.products[k].set(p, [m[0] + (k === 'pair' ? 0.3 : 0), m[1] + 0.8, RF + 0.1], k === 'roll' ? Math.PI / 2 : 0); });
    C.products.mixPair(P(t, B.bond - 0.6, B.bond + 0.6) * (1 - P(t, B.less, B.less + 0.5)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Terrace', from + 0.4);
    const a1 = P(t, B.sun - 0.2, B.sun + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2));
    chip(env, 'full sun', C.sky.sun(), a1, '#4A5F7A', 60, 24); chip(env, 'heavy rain', [15, 22, RF + 2], P(t, B.rain - 0.2, B.rain + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)), '#3E8EDB', 0, 24);
    chip(env, 'heats → expands', [15, 22, RF + 3.4], P(t, B.heats - 0.2, B.heats + 0.2) * (1 - P(t, B.cools - 0.3, B.cools)), BRAND.orange, 0, 24);
    chip(env, 'cools → shrinks', [15, 22, RF + 3.4], P(t, B.cools - 0.1, B.cools + 0.3) * (1 - P(t, B.moves - 0.2, B.moves)), '#4A5F7A', 0, 24);
    chip(env, 'it moves a little', C.crack.at, P(t, B.moves, B.moves + 0.4) * (1 - P(t, B.s3 - 0.4, B.s3)), RED, 40, 24);
    note(env, P(t, B.flex - 0.4, B.flex) * (1 - P(t, B.s3 - 0.4, B.s3)), 'WHY MANY TERRACE SYSTEMS', [['are flexible', TEAL]]);
    const L = [['liquid membrane · seamless skin', B.liq, B.s4], ['sheet membrane · sealed overlaps', B.seal - 0.6, B.s5], ['bitumen-based', B.s5 + 0.4, B.s6], ['cement-based coating', B.s6 + 0.5, B.s7],
      ['traditional layered method', B.trad, B.s8], ['heat-reflective top coat', B.refl, B.s9]];
    L.forEach(([s, a, b], i) => chip(env, s, i === 5 ? [T.mid(5)[0] + 0.6, T.mid(5)[1] - 5.5, RF + 0.4] : T.mid(i), P(t, a - 0.1, a + 0.3) * (1 - P(t, b - 0.4, b)), i === 5 ? BRAND.orange : '#2F5F92', i === 5 ? 0 : 30, 24));
    chip(env, '+ protective layer (sun)', [T.mid(2)[0], T.mid(2)[1] + 4.5, RF + 0.4], P(t, B.prot - 0.1, B.prot + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)), TEAL, 0, 22);
    chip(env, 'bonds well · some less flexible', [T.mid(3)[0], T.mid(3)[1] - 4, RF + 0.4], P(t, B.less - 0.4, B.less) * (1 - P(t, B.s7 - 0.4, B.s7)), '#4A5F7A', 0, 22);
    chip(env, 'e.g. brickbat coba', [T.mid(4)[0], T.mid(4)[1] - 4, RF + 0.4], P(t, B.coba - 0.4, B.coba) * (1 - P(t, B.s8 - 0.4, B.s8)), '#4A5F7A', 0, 22);
    note(env, P(t, B.cool - 0.5, B.cool) * (1 - P(t, B.s9 - 0.3, B.s9)), 'REFLECTS HEAT', [['can help keep the room below cooler', INK]], { w: 700 });
    note(env, P(t, B.walk - 0.5, B.walk - 0.1) * (1 - P(t, B.s10 - 0.3, B.s10)), 'WHICH ONE SUITS YOUR TERRACE?', [['walk on it?', INK], ['tiled or left open?', INK, P(t, B.tiled - 0.3, B.tiled)], ['how hot does it get?', INK, P(t, B.hot - 0.3, B.hot)]], { w: 640 });
    note(env, P(t, B.s10 - 0.2, B.s10 + 0.2) * f, 'ASK YOUR ENGINEER', [['to match the type to your answers', TEAL]], { w: 700 });
  }
  return { from, to, keys, update, draw, words: ['sun', 'rain', 'heats', 'cools', 'moves', 'flexible', 'liquidapplied', 'sheet', 'bitumenbased', 'cementbased', 'traditional', 'heatreflective', 'walk', 'tiled', 'hot', 'engineer'] };
};
