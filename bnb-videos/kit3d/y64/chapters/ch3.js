// Y64 chapter 3 — The jar check (S3_1–S3_4). Both heaps ("clean or dirty"); a hand sieve over the grey heap drops a puff of fine dust
// ("silt, clay or fine dust"). Then a clear jar on a stand: sand pours in, water fills it, the jar shakes, stands; the water clears, the sand layer
// sits at the bottom and a thin silt layer on top gets an orange band. A second jar beside it shows a thick top layer in red; card "first look ·
// not a lab test"; "show your engineer".
// [VERIFY: silt, clay or too much fine dust can weaken the mix; the jar check and what the layers show, as a first look only — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), clean: w('S3_1', 'clean'), dirty: w('S3_1', 'dirty'), silt: w('S3_1', 'silt'), dust: w('S3_1', 'dust'), weaken: w('S3_1', 'weaken'), look: w('S3_1', 'look'),
    s2: tl.start('S3_2'), jar: w('S3_2', 'jar'), sand: w('S3_2', 'sand'), water: w('S3_2', 'water'), shake: w('S3_2', 'shake'), stand: w('S3_2', 'stand'),
    s3: tl.start('S3_3'), first: w('S3_3', 'first'), silt2: w('S3_3', 'silt'), layer: w('S3_3', 'layer'),
    s4: tl.start('S3_4'), thick: w('S3_4', 'thick'), engineer: w('S3_4', 'engineer'), test: w('S3_4', 'test') };
  const JA = [13.2, 6.0], JB = [17.6, 6.0];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.heaps, { s: 37, yaw: -0.5 })), HOLD(B.silt - 0.4, Object.assign({}, K.heapM, { s: 70, fy: 13, fz: 3.2, yaw: -0.25 })),
    HOLD(B.look - 0.2, Object.assign({}, K.jar, { s: 72, fx: JA[0], fy: JA[1], fz: 2.0, yaw: -0.35 })), HOLD(B.jar, Object.assign({}, K.jar, { s: 102, fx: JA[0], fy: JA[1], fz: 2.4, yaw: -0.2 })),
    HOLD(B.shake - 0.2, Object.assign({}, K.jar, { s: 110, fx: JA[0], fy: JA[1], fz: 2.4, yaw: -0.1 })), HOLD(B.s3 + 0.2, Object.assign({}, K.jar, { s: 122, fx: JA[0], fy: JA[1], fz: 1.9, yaw: -0.25 })),
    HOLD(B.s4 - 0.1, Object.assign({}, K.jar, { s: 84, fx: 15.4, fy: 6.0, fz: 2.0, yaw: -0.25 })), HOLD(to + 0.5, Object.assign({}, K.jar, { s: 87, fx: 15.4, fy: 6.0, fz: 2.0, yaw: -0.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    S.heapM.set(1, ...L.heapM);
    const stk = 1 - P(t, B.look - 0.6, B.look - 0.1); S.stakeR.set(stk, L.heapR[0], L.heapR[1] - 4.6); S.stakeM.set(stk, L.heapM[0], L.heapM[1] - 4.6);
    S.heapR.set(1, ...L.heapR, 0, 1, P(t, B.clean - 0.2, B.clean + 0.2) * (1 - P(t, B.dirty, B.dirty + 0.3)) * 0.5, TEAL);
    const sv = P(t, B.silt - 0.6, B.silt) * (1 - P(t, B.s2 - 0.4, B.s2));
    S.sieve.set(sv, L.heapM[0] - 0.4, L.heapM[1] - 0.6, 4.6, t, P(t, B.silt - 0.2, B.dust + 0.2), 2.6);
    // the jar check
    const fill = P(t, B.sand - 0.2, B.sand + 0.9), wat = P(t, B.water - 0.2, B.water + 0.9), shk = P(t, B.shake - 0.2, B.shake) * (1 - P(t, B.stand - 0.2, B.stand + 0.2));
    const settle = P(t, B.stand, B.s3 + 1.4);
    S.jarA.set(P(t, B.look - 0.4, B.look + 0.2), ...JA, { t, fill, wat, shk, settle: wat < 0.99 ? 1 : settle, silt: 0.2, hl: P(t, B.silt2 - 0.2, B.silt2 + 0.2) });
    S.jarB.set(P(t, B.s4 - 0.3, B.s4 + 0.3), ...JB, { t, fill: 1, wat: 1, settle: 1, silt: 0.95, red: P(t, B.thick - 0.2, B.thick + 0.2) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'The jar check', from + 0.4);
    note(env, P(t, B.clean - 0.4, B.clean) * (1 - P(t, B.look - 0.3, B.look)), 'BOTH TYPES', [['can be clean or dirty', INK], ['too much silt, clay or fine dust', '#FFD2CA', P(t, B.silt - 0.3, B.silt)]], { w: 640 });
    chip(env, 'fine dust', S.sieve.dustPt(), P(t, B.dust, B.dust + 0.3) * (1 - P(t, B.look - 0.5, B.look - 0.2)), RED, 10, 24);
    note(env, P(t, B.look - 0.3, B.look + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'A FIRST LOOK ON SITE', [['jar · sand · water', INK, P(t, B.water - 0.3, B.water)], ['shake it, let it stand', BRAND.orange, P(t, B.shake - 0.3, B.shake)]], { w: 560 });
    note(env, P(t, B.s3 - 0.3, B.s3 + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WHAT YOU SEE', [['sand settles first', INK, P(t, B.first - 0.3, B.first)], ['fine silt on top', BRAND.orange, P(t, B.silt2 - 0.3, B.silt2)]], { w: 520 });
    chip(env, 'silt layer', S.jarA.siltPt(), P(t, B.silt2, B.silt2 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 0, 24, 110);
    chip(env, 'sand', S.jarA.sandPt(), P(t, B.first, B.first + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), '#3E4856', 0, 22, 80);
    chip(env, 'thick top layer?', S.jarB.top(), P(t, B.thick, B.thick + 0.3) * f, RED, 10, 24);
    note(env, P(t, B.s4 - 0.3, B.s4 + 0.1) * f, 'FIRST LOOK · NOT A LAB TEST', [['show your engineer', TEAL, P(t, B.engineer - 0.3, B.engineer)], ['ask: does it need a proper test?', INK, P(t, B.test - 0.4, B.test)]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['clean', 'dirty', 'silt', 'dust', 'jar', 'shake', 'layer', 'thick', 'engineer', 'test'] };
};
