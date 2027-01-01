// Y64 chapter 2 — Grains and the mix (S2_1–S2_5). Magnifier discs rise over each heap: smooth rounded grains (river sand) vs sharp angular grains
// (M-sand). Two mixing trays in front: one mix flows out low and wide, the other holds its shape ("stiffer"). Card: your engineer may adjust the mix.
// The mistake: a water jug tips extra water into the stiff tray, the mix slumps and flashes red ("can weaken"); teal card "ask your engineer before adding water".
// [VERIFY: typical grain shapes; effect on workability; mix adjusted for the sand; extra water weakens concrete and mortar — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), closely: w('S2_1', 'closely'), smooth: w('S2_1', 'smooth'), rounded: w('S2_1', 'rounded'), sharper: w('S2_1', 'sharper'), angular: w('S2_1', 'angular'),
    s2: tl.start('S2_2'), feels: w('S2_2', 'feels'), flow: w('S2_2', 'flow'), lock: w('S2_2', 'lock'), stiffer: w('S2_2', 'stiffer'),
    s3: tl.start('S2_3'), adjust: w('S2_3', 'adjust'), s4: tl.start('S2_4'), mistake: w('S2_4', 'mistake'), water: w('S2_4', 'water'), stiff: w('S2_4', 'stiff'),
    s5: tl.start('S2_5'), weaken: w('S2_5', 'weaken'), ask: w('S2_5', 'ask') };
  const TR = [9.5, 5.6], TM = [20.5, 5.6];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.heaps, { s: 38, fz: 3.4, yaw: -0.45 })), HOLD(B.smooth - 0.3, Object.assign({}, K.heapR, { s: 78, fy: 13, fz: 4.6, ty: 560, yaw: -0.2 })),
    HOLD(B.sharper - 0.3, Object.assign({}, K.heapM, { s: 78, fy: 13, fz: 4.6, ty: 560, yaw: -0.2 })),
    HOLD(B.s2 + 0.3, Object.assign({}, K.trays, { s: 58, yaw: -0.35 })), HOLD(B.lock - 0.2, Object.assign({}, K.trays, { s: 67, fx: 16, yaw: -0.2 })),
    HOLD(B.s4, Object.assign({}, K.trays, { s: 87, fx: TM[0], fy: TM[1], fz: 1.4, yaw: -0.3 })), HOLD(B.weaken - 0.2, Object.assign({}, K.trays, { s: 96, fx: TM[0], fy: TM[1], fz: 1.2, yaw: -0.15 })),
    HOLD(to + 0.5, Object.assign({}, K.trays, { s: 90, fx: TM[0] - 0.5, fy: TM[1], fz: 1.4, yaw: -0.25 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const trays = P(t, B.s2 - 0.6, B.s2);
    S.heapR.set(1, ...L.heapR); S.heapM.set(1, ...L.heapM);
    S.stakeR.set(1 - trays, L.heapR[0], L.heapR[1] - 4.6); S.stakeM.set(1 - trays, L.heapM[0], L.heapM[1] - 4.6);
    const magOut = P(t, B.s2 - 0.4, B.s2 + 0.2);
    S.magR.set(P(t, B.closely - 0.5, B.closely + 0.1) * (1 - magOut), L.heapR[0], L.heapR[1] - 1.5, 5.4, 0, P(t, B.rounded - 0.2, B.rounded + 0.2) * (1 - P(t, B.sharper - 0.4, B.sharper)));
    S.magM.set(P(t, B.closely - 0.2, B.closely + 0.4) * (1 - magOut), L.heapM[0], L.heapM[1] - 1.5, 5.4, 0, P(t, B.angular - 0.2, B.angular + 0.2));
    // trays: rounded mix flows, angular mix holds; then extra water slumps the stiff one (red)
    const pour = P(t, B.water - 0.3, B.water + 0.9), slump = P(t, B.water + 0.2, B.s5 + 0.6), red = P(t, B.weaken - 0.3, B.weaken + 0.1) * (1 - P(t, B.ask - 0.2, B.ask + 0.3));
    S.trayR.set(trays * (1 - P(t, B.s4 - 0.4, B.s4)), ...TR, P(t, B.flow - 0.5, B.flow + 0.8));
    S.trayM.set(trays, ...TM, 0.08 + 0.75 * slump, red, slump);
    S.jug.set(P(t, B.mistake - 0.2, B.mistake + 0.3) * (1 - P(t, B.ask - 0.4, B.ask)), TM[0] - 2.3, TM[1] + 0.2, 1.7, pour * (1 - P(t, B.s5 - 0.2, B.s5 + 0.4)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Grains and the mix', from + 0.4);
    const g1 = 1 - P(t, B.s2 - 0.4, B.s2);
    chip(env, 'smooth · rounded', S.magR.top(), P(t, B.rounded - 0.2, B.rounded + 0.2) * g1, BRAND.orange, 20, 26);
    chip(env, 'sharp · angular', S.magM.top(), P(t, B.angular - 0.2, B.angular + 0.2) * g1, '#3E4856', 20, 26);
    note(env, P(t, B.closely - 0.4, B.closely) * g1, 'LOOK CLOSELY', [['the grains are different', INK]], { w: 560 });
    note(env, P(t, B.feels - 0.5, B.feels - 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'HOW THE MIX BEHAVES', [['rounded grains flow more easily', INK, P(t, B.flow - 0.4, B.flow)], ['angular grains: a stiffer mix', INK, P(t, B.stiffer - 0.4, B.stiffer)]], { w: 660 });
    chip(env, 'flows', S.trayR.top(), P(t, B.flow, B.flow + 0.3) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.2)), '#3E4856', 20, 24);
    chip(env, 'holds its shape', S.trayM.top(), P(t, B.stiffer, B.stiffer + 0.3) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.2)), '#3E4856', 20, 24);
    note(env, P(t, B.s3 - 0.3, B.s3 + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'YOUR ENGINEER', [['may adjust the mix', BRAND.orange], ['for the sand you use', INK, P(t, B.adjust - 0.3, B.adjust)]], { w: 560 });
    note(env, P(t, B.mistake - 0.4, B.mistake) * (1 - P(t, B.ask - 0.4, B.ask)), 'THE MISTAKE', [['extra water on site', '#FFD2CA'], ['to ease a stiff mix', INK, P(t, B.stiff - 0.3, B.stiff)]], { kc: '#FF8A7A', w: 560 });
    chip(env, 'can weaken the mix', S.trayM.top(), P(t, B.weaken, B.weaken + 0.3) * (1 - P(t, B.ask - 0.4, B.ask)), RED, 20, 26);
    note(env, P(t, B.ask - 0.3, B.ask + 0.1) * f, 'ASK FIRST', [['ask your engineer', TEAL], ['before adding water', INK]], { w: 540 });
  }
  return { from, to, keys, update, draw, words: ['rounded', 'angular', 'flow', 'stiffer', 'engineer', 'mistake', 'water', 'weaken'] };
};
