// Y52 chapter 4 — Dimensions (S4_1–S4_4). Walls low; 3D dimension bars with ticks glow along the back and the left side (values are blank pills,
// never digits); the 3D "units?" board (feet + inches · or · metres), red chip "an easy mistake"; in bed 1 two measuring bars compare "inside the
// walls" (teal) and "to the wall centres" (orange), chip "W × L"; the chain of short bars slides down and snaps onto the overall bar (teal); the
// setback line (illustrative, never sized) and the footprint glow show the plan inside the plot; S4_4 one bar sticks out red "doesn't add up".
// [VERIFY: how room sizes are usually dimensioned (clear inside vs centre line) and how to check the chain — engineer]. No values on screen.
import { W, gcard, chip, win, lift, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { dims: w('S4_1', 'dimensions'), ticks: w('S4_1', 'ticks'), units: w('S4_1', 'units'), feet: w('S4_1', 'feet'), metres: w('S4_1', 'metres'), mistake: w('S4_1', 'mistake'),
    s2: tl.start('S4_2'), two: w('S4_2', 'two'), width: w('S4_2', 'width'), clear: w('S4_2', 'clear'), inside: w('S4_2', 'inside', 1), centres: w('S4_2', 'centres'), bed: w('S4_2', 'bed'),
    s3: tl.start('S4_3'), chain: w('S4_3', 'chain'), add: w('S4_3', 'add'), overall: w('S4_3', 'overall'), plot: w('S4_3', 'plot'), setbacks: w('S4_3', 'setbacks'), authority: w('S4_3', 'authority'),
    s4: tl.start('S4_4'), odd: w('S4_4', 'odd'), dont: w('S4_4', "don't"), ask: w('S4_4', 'ask') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.dims, { s: 17, yaw: -0.3 })), HOLD(B.ticks, Object.assign({}, C.dims, { s: 18, yaw: -0.1 })),
    HOLD(B.units + 0.2, P.boardCam(P.boards.units, { s: 36, yaw: -0.3, tx: 1180, ty: 520 })), HOLD(B.mistake, P.boardCam(P.boards.units, { s: 37, yaw: -0.15, tx: 1180, ty: 520 })),
    HOLD(B.s2 + 0.8, Object.assign({}, C.back, { s: 28, yaw: -0.25, pitch: 0.66, fx: 9, fy: 30, tx: 1150 })), HOLD(B.bed, Object.assign({}, C.back, { s: 29, yaw: -0.45, pitch: 0.66, fx: 9, fy: 30, tx: 1150 })),
    HOLD(B.s3 + 0.5, Object.assign({}, C.dims, { s: 21, yaw: -0.1, pitch: 0.5, fy: 33 })), HOLD(B.overall, Object.assign({}, C.dims, { s: 21, yaw: 0.05, pitch: 0.5, fy: 33 })),
    HOLD(B.plot - 0.2, Object.assign({}, C.top, { s: 13, yaw: -0.2, pitch: 0.48 })), HOLD(B.s4 - 0.2, Object.assign({}, C.top, { s: 13.5, yaw: -0.05, pitch: 0.48 })),
    HOLD(B.s4 + 0.8, Object.assign({}, C.dims, { s: 22, yaw: -0.2, pitch: 0.5, fy: 34 })), HOLD(to + 0.3, Object.assign({}, C.dims, { s: 22, yaw: -0.35, pitch: 0.5, fy: 34 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    lift(P, 0.3, 0.6);
    const dA = pr(t, B.dims - 0.3, B.dims + 0.8); P.dims.back.set(dA, B.s3 < t && t < B.s4 ? TEAL : undefined); P.dims.left.set(dA);
    P.dims.setChain(dA, pr(t, B.add - 0.4, B.overall + 0.2), pr(t, B.dont - 0.5, B.dont + 0.3));
    P.boards.units.set(pr(t, B.units - 0.4, B.units + 0.2) * (1 - pr(t, B.s2 + 0.2, B.s2 + 0.7)));
    P.roomDims.inside.set(pr(t, B.clear - 0.3, B.inside + 0.3) * (1 - pr(t, B.s3, B.s3 + 0.4))); P.roomDims.centre.set(pr(t, B.centres - 0.4, B.centres + 0.3) * (1 - pr(t, B.s3, B.s3 + 0.4)));
    P.setbackLine.set(pr(t, B.setbacks - 0.6, B.setbacks + 0.6) * (1 - pr(t, B.s4 + 0.4, B.s4 + 0.9))); P.foot.set(pr(t, B.plot - 0.3, B.plot + 0.4) * (1 - pr(t, B.s4 + 0.4, B.s4 + 0.9)), 1);
    if (t > B.bed - 0.6 && t < B.s3 + 0.4) P.furniture.set(0); // (furniture comes in chapter 5)
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Dimensions', from + 0.4);
    const da = win(env, t, B.dims + 0.2, B.units - 0.3) * f; gcard(env, da, 'DIMENSIONS', [['numbers along the lines', INK], ['ticks or arrows at each end', INK, pr(t, B.ticks - 0.3, B.ticks)]], { size: 44 });
    chip(env, 'an easy mistake', [15, -1.9, 10.2], win(env, t, B.mistake - 0.2, B.s2 + 0.2) * f, RED, 26);
    chip(env, 'W × L', [9, 32.6, 0.8], win(env, t, B.width - 0.2, B.s3) * f, '#5A2A12', 28);
    chip(env, 'inside the walls', [12.2, 31.2, 4.6], win(env, t, B.inside - 0.1, B.s3) * f, TEAL, 24); chip(env, 'to the wall centres', [5.6, 29.6, 4.6], win(env, t, B.centres - 0.1, B.s3) * f, BRAND.orange, 24);
    const ra = win(env, t, B.centres + 0.4, B.s3 - 0.1) * f; gcard(env, ra, 'ASK WHICH ONE', [['it matters for', INK], ['a bed or a wardrobe', BRAND.orange]], { size: 44 });
    chip(env, 'adds up', [15, 37.6, 1.6], win(env, t, B.overall, B.plot) * f, TEAL, 26);
    chip(env, 'setback line', [28.4, 22, 1.2], win(env, t, B.setbacks, B.s4) * f, BRAND.orange, 24);
    const pa = win(env, t, B.plot, B.s4 - 0.1) * f; gcard(env, pa, 'THE OVERALL SIZE', [['should match your plot', INK], ['after the setbacks', BRAND.orange, pr(t, B.setbacks - 0.3, B.setbacks)], ['your local authority asks for', INK, pr(t, B.authority - 0.3, B.authority)]], { size: 42 });
    chip(env, "doesn't add up", [27, 37.6, 2.2], win(env, t, B.dont, to) * f, RED, 26);
    const aa = win(env, t, B.ask - 0.2, to) * f; gcard(env, aa, 'ODD NUMBER?', [['ask before you sign', TEAL]], { size: 48 });
  }
  return { from, to, keys, update, draw, words: ['dimensions', 'ticks', 'units', 'feet', 'metres', 'mistake', 'width', 'length', 'clear', 'inside', 'centres', 'chain', 'overall', 'plot', 'setbacks', 'sign'] };
};
