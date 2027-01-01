// Y68 chapter 2 — Doors and windows (S2_1–S2_5). The bedroom door swings and scrapes a red arc on the floor; a key ring at the front-door lock: two
// keys turn teal, one fails red; "hinges" → the door is rehung and swings clear with a teal arc. The bedroom window slides and judders on a gritty
// track, the grit clears and it slides clean; a crack on the glass glows red. Outside: a thin red gap round the frame, a rain streak runs into it,
// the gap seals teal. "Count the keys" → the key ring flies to its hook beside the snag board; two new rows.
// [VERIFY: gaps between frames and walls can let rainwater in — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
import { pins, scene } from './_snag.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), open: w('S2_1', 'open'), smoothly: w('S2_1', 'smoothly'), scraping: w('S2_1', 'scraping'), sticking: w('S2_1', 'sticking'),
    s2: tl.start('S2_2'), fully: w('S2_2', 'fully'), lock: w('S2_2', 'lock'), latch: w('S2_2', 'latch'), key: w('S2_2', 'key'),
    s3: tl.start('S2_3'), hinges: w('S2_3', 'hinges'), firm: w('S2_3', 'firm'), windows: w('S2_3', 'windows'), cracks: w('S2_3', 'cracks'), sliding: w('S2_3', 'sliding'), grit: w('S2_3', 'grit'), mesh: w('S2_3', 'mesh'),
    s4: tl.start('S2_4'), joint: w('S2_4', 'joint'), outside: w('S2_4', 'outside'), gap: w('S2_4', 'gap'), rainwater: w('S2_4', 'rainwater'), monsoon: w('S2_4', 'monsoon'),
    s5: tl.start('S2_5'), count: w('S2_5', 'count'), label: w('S2_5', 'label') };
  const keys = [HOLD(from + 0.6, cam(K.bed, { s: 38, yaw: -0.45, fx: 16.8, fy: 17.2 })), HOLD(B.scraping - 0.4, cam(K.bed, { s: 50, yaw: -0.2, fx: 16.6, fy: 17 })),
    HOLD(B.s2 + 0.1, cam(K.facade, { s: 46, yaw: -0.35, fx: 12, fz: 4.5 })), HOLD(B.key - 0.3, cam(K.facade, { s: 52, yaw: -0.15, fx: 12.2, fz: 4.2 })),
    HOLD(B.hinges - 0.3, cam(K.bed, { s: 46, yaw: -0.35, fx: 16.6, fy: 17 })), HOLD(B.windows - 0.2, cam(K.window, { s: 40, yaw: -0.35 })), HOLD(B.grit - 0.3, cam(K.window, { s: 50, yaw: -0.15, fz: 4.5 })),
    HOLD(B.s4 + 0.1, cam(K.window, { s: 40, yaw: 0.3, fx: 23 })), HOLD(B.rainwater - 0.4, cam(K.window, { s: 50, yaw: 0.2, fx: 23.5, fz: 6.5 })),
    HOLD(B.s5 - 0.1, cam(K.board, { s: 38, yaw: -0.35, fx: 23.5, tx: 1250 })), HOLD(to + 0.5, cam(K.board, { s: 40, yaw: -0.2, fx: 23.5, tx: 1250 }))];
  const inWin = (t) => t >= from && t < to;
  const ROW = [B.scraping + 0.3, B.gap + 0.5];
  function update(t) {
    if (!inWin(t)) return;
    // door: swing 1 (scrapes, red) → close → rehung, swing 2 clear (teal)
    const sw1 = P(t, B.open, B.scraping + 0.6) * (1 - P(t, B.s2 - 0.6, B.s2)), sw2 = P(t, B.hinges + 0.3, B.firm + 0.6) * (1 - P(t, B.windows - 0.8, B.windows - 0.2));
    const fixed = P(t, B.hinges - 0.2, B.hinges + 0.3);
    S.door.set(Math.max(sw1, sw2), 1 - fixed, fixed > 0.5 ? U.bump(t, B.firm + 0.2, 0.9) : P(t, B.scraping - 0.5, B.scraping) * (1 - P(t, B.s2 - 0.4, B.s2)), fixed > 0.5 ? 'teal' : 'red');
    // keys at the lock, then to the hook
    const ka = P(t, B.s2 + 0.1, B.s2 + 0.5) * (1 - P(t, B.hinges - 0.6, B.hinges - 0.2)) + P(t, B.count - 0.3, B.count);
    S.keys.set(Math.min(1, ka), P(t, B.count, B.count + 0.9), [['teal', P(t, B.lock, B.lock + 0.3)], ['teal', P(t, B.latch, B.latch + 0.3)], ['red', P(t, B.key, B.key + 0.3)]], Math.max(0, t - B.lock));
    // window
    const sl = P(t, B.sliding - 0.6, B.sliding + 0.4) * (1 - P(t, B.grit + 0.1, B.grit + 0.6)) + P(t, B.grit + 0.7, B.mesh + 0.2) * (1 - P(t, B.s4 - 0.5, B.s4));
    const gr = 1 - P(t, B.grit, B.grit + 0.5);
    S.win.set(sl, t < B.grit + 0.3 ? 1 : 0, gr * P(t, B.windows - 0.5, B.windows), P(t, B.cracks - 0.2, B.cracks + 0.2), P(t, B.joint, B.joint + 0.4) * (1 - P(t, B.monsoon + 0.5, B.monsoon + 0.9)), P(t, B.monsoon + 0.5, B.monsoon + 0.9) * (1 - P(t, B.s5 - 0.3, B.s5)), t > B.rainwater - 0.6 && t < B.monsoon + 0.4 ? ((t - B.rainwater + 0.6) % 1.1) / 1.1 : -1);
    S.wall.set(1, 0.35, 1, 0.4, 1, 0.3, 1, 0.3);
    const n = 5 + ROW.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0);
    pins(env, n); scene(env, n); S.fl.set(null, [], 1, 0, 0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Doors and windows', from + 0.4);
    note(env, P(t, B.open - 0.3, B.open + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)), 'OPEN AND CLOSE EVERY ONE', [['moves smoothly', TEAL], ['no scraping, no sticking', '#FFD2CA', P(t, B.scraping - 0.4, B.scraping)]], { w: 640 });
    chip(env, 'scrapes the floor', S.door.arc, P(t, B.scraping, B.scraping + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), RED, 50, 22);
    note(env, P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'CLOSES FULLY', [['lock and latch work', INK], ['with every key you were given', TEAL, P(t, B.key - 0.5, B.key - 0.1)]], { w: 640 });
    chip(env, 'this key fails', S.keys.door, P(t, B.key + 0.2, B.key + 0.5) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 110, 22);
    note(env, P(t, B.hinges - 0.3, B.hinges + 0.1) * (1 - P(t, B.windows - 0.3, B.windows)), 'HINGES AND FRAME', [['hinges tight', INK], ['frame firm in the wall', TEAL, P(t, B.firm - 0.4, B.firm)]], { w: 560 });
    note(env, P(t, B.windows - 0.2, B.windows + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WINDOWS', [['glass: cracks and scratches', '#FFD2CA', P(t, B.cracks - 0.4, B.cracks)], ['clean the tracks · handles and mesh', INK, P(t, B.sliding - 0.4, B.sliding)]], { w: 660 });
    chip(env, 'grit on the track', S.win.sill, P(t, B.sliding, B.sliding + 0.3) * (1 - P(t, B.grit + 0.4, B.grit + 0.8)), RED, 30, 22);
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'FRAME TO WALL, FROM OUTSIDE', [['a gap can let rainwater in', '#FFD2CA', P(t, B.gap - 0.4, B.gap)], ['in the monsoon', INK, P(t, B.monsoon - 0.5, B.monsoon - 0.1)]], { w: 660 });
    chip(env, 'gap at the frame', S.win.gap, P(t, B.gap, B.gap + 0.3) * (1 - P(t, B.monsoon + 0.4, B.monsoon + 0.7)), RED, 50, 22);
    chip(env, 'sealed', S.win.gap, P(t, B.monsoon + 0.7, B.monsoon + 1.0) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 50, 22);
    note(env, P(t, B.s5 - 0.2, B.s5 + 0.2) * f, 'KEYS', [['count them, and label them', TEAL]], { w: 540 });
  }
  return { from, to, keys, update, draw, words: ['smoothly', 'scraping', 'sticking', 'fully', 'lock', 'key', 'hinges', 'glass', 'grit', 'gap', 'rainwater', 'monsoon', 'count', 'label'] };
};
