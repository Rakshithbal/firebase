// Y41 chapter 4 — Practical checks (S4_1–S4_8). Four 3D props rise in turn in front of the chosen plot: a blank SAMPLE document stack (title, land use,
// layout, khata get teal ticks; conversion stays grey "ask your advocate") with a 3D sign to the DC conversion video; a tap, a drain stub and a small
// electricity pole (each glows teal); a soil-core cylinder whose dark band glows orange; a high-tension line on two towers over a neighbouring plot (red).
import { card, checklist, chip, wordOf, SOFT, TEAL, RED } from './_y41.js';
export default (env) => {
  const { U, tl, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { checks: w('S4_1', 'checks'), skip: w('S4_1', 'skip'), s2: tl.start('S4_2'), documents: w('S4_2', 'documents'), title: w('S4_2', 'title'), land: w('S4_2', 'land'), layout: w('S4_2', 'layout'), khata: w('S4_2', 'khata'),
    s3: tl.start('S4_3'), farmland: w('S4_3', 'farmland'), converted: w('S4_3', 'converted'), video: w('S4_3', 'video'), s4: tl.start('S4_4'), advocate: w('S4_4', 'advocate'), money: w('S4_4', 'money'),
    s5: tl.start('S4_5'), services: w('S4_5', 'services'), water: w('S4_5', 'water'), drainage: w('S4_5', 'drainage'), electricity: w('S4_5', 'electricity'),
    s6: tl.start('S4_6'), ground: w('S4_6', 'ground'), pits: w('S4_6', 'pits'), filled: w('S4_6', 'filled'), soil: w('S4_6', 'soil'), s7: tl.start('S4_7'), black: w('S4_7', 'black'), foundation: w('S4_7', 'foundation'),
    s8: tl.start('S4_8'), surroundings: w('S4_8', 'surroundings'), ht: w('S4_8', 'hightension'), drain: w('S4_8', 'drain'), stream: w('S4_8', 'stream') };
  const DX = 13.0, DY = 4.4, SX = 35.5, SY = 4.6, CX = 27.0, CY = 4.4;   // docs / services / soil core positions (plan ft)
  const VW = Object.assign({}, C.front, { s: 17, fx: 22, fy: 10, fz: 2, yaw: -0.28, pitch: 0.86 });
  const VD = Object.assign({}, C.front, { s: 40, tx: 1400, fx: DX + 0.5, fy: DY, fz: 4.2, yaw: -0.18, pitch: 0.7 }), VDC = Object.assign({}, C.front, { s: 38.4, fx: DX + 7, fy: 6, fz: 3, yaw: -0.2, pitch: 0.78 });
  const VS = Object.assign({}, C.front, { s: 54.4, fx: SX + 0.5, fy: SY, fz: 5, yaw: -0.32, pitch: 0.74 }), VC = Object.assign({}, C.front, { s: 64, fx: CX, fy: CY, fz: 3.6, yaw: -0.3, pitch: 0.72 });
  const VH = Object.assign({}, C.row, { s: 26, fx: 44, fy: 19, fz: 6, yaw: -0.55, pitch: 0.8 });
  const keys = [HOLD(from + 1.0, VW), HOLD(B.s2 - 0.3, Object.assign({}, VW, { yaw: -0.22 })), HOLD(B.documents + 0.5, VD), HOLD(B.s3 + 0.2, Object.assign({}, VD, { yaw: -0.26 })),
    HOLD(B.video - 0.3, VDC), HOLD(B.s5 - 0.2, Object.assign({}, VDC, { yaw: -0.26 })), HOLD(B.services + 0.4, VS), HOLD(B.s6 - 0.2, Object.assign({}, VS, { yaw: -0.4 })),
    HOLD(B.ground + 0.5, VC), HOLD(B.s8 - 0.3, Object.assign({}, VC, { yaw: -0.22 })), HOLD(B.ht + 0.4, VH), HOLD(to + 0.4, Object.assign({}, VH, { yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    K.P1.glow(0.35 * P(t, from + 0.5, from + 1.5) * f, BRAND.orange);
    const st = (t0) => (t < t0 - 0.1 ? 0 : t < t0 + 1.4 ? 3 : 1);
    K.docs.set(P(t, B.documents - 0.5, B.documents + 0.7), [st(B.title), st(B.land), st(B.layout), st(B.khata), t > B.converted - 0.1 ? 2 : 0], DX, DY, 0.06, 1.8, 5);
    K.sign2.set(P(t, B.video - 0.5, B.video + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.3)), 'dc', DX + 14.5, 6.0, -0.08, 1.15);
    K.services.set(P(t, B.services - 0.4, B.electricity + 0.4), [P(t, B.water - 0.2, B.water + 0.3), P(t, B.drainage - 0.2, B.drainage + 0.3), P(t, B.electricity - 0.2, B.electricity + 0.3)].map((g) => g * (1 - P(t, B.s6, B.s6 + 0.6))), SX, SY);
    K.soilCore.set(P(t, B.ground - 0.3, B.ground + 1.2), P(t, B.black - 0.2, B.black + 0.4), CX, CY, 1.3);
    K.htline.set(P(t, B.ht - 0.6, B.ht + 0.4), P(t, B.ht, B.ht + 0.5));
    const g3 = 0.45 * P(t, B.ht + 0.2, B.ht + 0.6) * f; if (g3 > 0.01) K.plots[3].glow(g3, RED); }
  function draw(t) { if (!inWin(t)) return;
    env.chapterCard(t, 4, 'Practical checks', from + 0.4);
    const a0 = P(t, B.checks, B.checks + 0.35) * (1 - P(t, B.s2 + 0.5, B.s2 + 0.9)) * P(t, from + 3.0, from + 3.4);
    card(env, 'BEFORE ANY ADVANCE', ['The checks that', ['no tradition can skip', BRAND.orange]], a0, { size: 46 });
    const a1 = P(t, B.s2 + 0.5, B.s2 + 0.9) * (1 - P(t, B.s5 - 0.4, B.s5));
    checklist(env, '1 · DOCUMENTS', [['Clear title', B.title], ['Right land use', B.land], ['Approved layout', B.layout], ['Khata in the seller\u2019s name', B.khata], ['Farmland? Converted?', B.farmland, '#A79C92']], t, a1, { w: 600, gap: 62 });
    chip(env, 'ask your advocate', K.docs.card(4), P(t, B.converted + 0.2, B.converted + 0.6) * (1 - P(t, B.s5 - 0.4, B.s5)), '#5E6B7B', -60, 22);
    chip(env, 'an advocate checks every paper', K.docs.card(2), P(t, B.advocate - 0.1, B.advocate + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)), TEAL, -110, 24);
    const a2 = P(t, B.s5, B.s5 + 0.35) * (1 - P(t, B.s6 - 0.4, B.s6));
    checklist(env, '2 · SERVICES', [['Water connection or source', B.water], ['A drainage line', B.drainage], ['Electricity close by', B.electricity]], t, a2, { w: 600 });
    chip(env, 'water', K.services.tap(), P(t, B.water, B.water + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)), TEAL, -60, 22);
    chip(env, 'drainage', K.services.drain(), P(t, B.drainage, B.drainage + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)), TEAL, -60, 22);
    chip(env, 'electricity', K.services.pole(), P(t, B.electricity, B.electricity + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)), TEAL, -60, 22);
    const a3 = P(t, B.s6, B.s6 + 0.35) * (1 - P(t, B.s8 - 0.4, B.s8));
    card(env, '3 · THE GROUND', ['Old pits? Filled land?', 'the soil itself'].concat(t > B.black - 0.3 ? [['black cotton soil: ask your engineer', BRAND.orange]] : []), a3, { size: 42 });
    chip(env, 'black cotton soil', K.soilCore.band(), P(t, B.black + 0.2, B.black + 0.6) * (1 - P(t, B.s8 - 0.4, B.s8)), BRAND.orange, -110, 24);
    const a4 = P(t, B.s8, B.s8 + 0.35) * (1 - P(t, to - 0.6, to - 0.2));
    card(env, '4 · THE SURROUNDINGS', [['High-tension lines overhead?', RED], 'an open drain? a stream bed?'], a4, { size: 42 });
    chip(env, 'high-tension line', K.htline.mid, P(t, B.ht + 0.3, B.ht + 0.7) * (1 - P(t, to - 0.6, to - 0.2)), RED, -70, 24); }
  return { from, to, keys, update, draw, words: ['checks', 'documents', 'title', 'land', 'layout', 'khata', 'farmland', 'converted', 'advocate', 'services', 'water', 'drainage', 'electricity', 'ground', 'pits', 'soil', 'black', 'cotton', 'hightension', 'drain', 'stream'] };
};
