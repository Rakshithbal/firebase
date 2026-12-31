// Y30 chapter 3 — Shade (S3_1–S3_8). A sun arc over the tile (wide). S3_2: morning sun from the east, soft rays. S3_3: low west sun, red-orange
// rays shoot under the frame top into the window. S3_4: vertical fins rise and stop the low rays (teal), then a slatted screen slides in with air
// arrows passing through. S3_5: high sun, the sunshade (frame top) stops the steep rays. S3_6: the stair window gets a deep reveal (its own shade).
// S3_7: rain; a flat ledge over the stair window streaks the wall (red). S3_8: sloped top + drip edge throw the water clear (teal).
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, roWall, roDrip } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S3_2'), s3 = S('S3_3'), s4 = S('S3_4'), s5 = S('S3_5'), s6 = S('S3_6'), s7 = S('S3_7'), s8 = S('S3_8');
  const tSun = w('S3_1', 'sun'), tMons = w('S3_1', 'monsoon'), tComf = w('S3_1', "it's"), tMorning = w('S3_2', 'morning'), tWest = w('S3_3', 'west'), tFlat = w('S3_3', 'flat');
  const tFins = w('S3_4', 'fins'), tScreen = w('S3_4', 'screen'), tAir = w('S3_4', 'air'), tHigh = w('S3_5', 'high'), tDeep = w('S3_5', 'deep');
  const tRec = w('S3_6', 'recessed'), tOwn = w('S3_6', 'own'), tLedge = w('S3_7', 'ledge'), tStain = w('S3_7', 'stains'), tSlope = w('S3_8', 'slope'), tDrip = w('S3_8', 'drip'), tEng = w('S3_8', 'engineer');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 22 })), HOLD(from + 3.4, Object.assign({}, C.sun, { s: 14 })), HOLD(s2 - 0.3, Object.assign({}, C.sun, { s: 14.5, yaw: -0.3 })),
    HOLD(s2 + 1.0, Object.assign({}, C.sun, { s: 15, yaw: -0.16 })), HOLD(s3 - 0.3, Object.assign({}, C.sun, { s: 15.5, yaw: -0.2 })),
    HOLD(s3 + 1.0, Object.assign({}, C.ffwin, { s: 24, yaw: -0.5, fz: 16, tx: 1120 })), HOLD(s4 - 0.3, Object.assign({}, C.ffwin, { s: 24.5, yaw: -0.54, fz: 16, tx: 1120 })),
    HOLD(s4 + 1.0, Object.assign({}, C.ffwin, { s: 33, yaw: -0.62, fz: 16.5 })), HOLD(s5 - 0.3, Object.assign({}, C.ffwin, { s: 34, yaw: -0.66, fz: 16.5 })),
    HOLD(s5 + 1.0, Object.assign({}, C.ffwin, { s: 25, yaw: -0.3, pitch: 1.24, fz: 19, tx: 1120 })), HOLD(s6 - 0.3, Object.assign({}, C.ffwin, { s: 25.5, yaw: -0.26, pitch: 1.24, fz: 19, tx: 1120 })),
    HOLD(s6 + 1.0, C.stairwin), HOLD(s7 - 0.3, Object.assign({}, C.stairwin, { s: 43, yaw: -0.58 })),
    HOLD(s7 + 1.0, Object.assign({}, C.stairwin, { s: 36, yaw: -0.42, fz: 16.5 })), HOLD(to + 0.4, Object.assign({}, C.stairwin, { s: 37, yaw: -0.5, fz: 16.5 }))];
  const inWin = (t) => t >= from && t < to;
  const HIGHT = [[11.0, 18.6], [12.2, 19.0], [13.4, 18.7], [14.6, 19.1], [15.6, 18.8], [11.6, 19.3], [14.0, 19.4]];
  function update(t) {
    if (!inWin(t)) return;
    // sun: rises over the arc in S3_1, sits east in S3_2, low west in S3_3–S3_4, high in S3_5
    const sunA = P(t, from + 1.2, from + 2.4) * (1 - P(t, s6 - 0.4, s6 + 0.2));
    let u = U.lerp(0.25, 0.5, P(t, from + 1.2, tComf));
    u = U.lerp(u, 0.1, P(t, s2 - 0.2, tMorning)); u = U.lerp(u, 0.91, P(t, s3 - 0.2, tWest + 0.4)); u = U.lerp(u, 0.52, P(t, s5 - 0.2, tHigh + 0.3));
    const rayA = P(t, tMorning - 0.4, tMorning + 0.3) * (1 - P(t, tHigh + 1.4 + 2.6, s6 - 0.3));
    const west = P(t, s3 - 0.2, tWest + 0.4) * (1 - P(t, s5 - 0.2, tHigh));
    const col = new env.THREE.Color('#FFD58A').lerp(new env.THREE.Color('#E8452B'), west).getStyle();
    const finsP = P(t, tFins - 0.4, tFins + 1.0);
    const high = P(t, s5 - 0.2, tHigh + 0.3);
    const block = high > 0.5 ? P(t, tHigh + 0.2, tHigh + 1.0) : west > 0.5 ? finsP : 0;
    B.sun.set(sunA, u, rayA, block, col, high > 0.5 ? 3.2 : 2.5, high > 0.5 ? HIGHT : null);
    env.rain(U.win(t, tMons - 0.3, tComf + 0.6, 0.5) * 0.6 + U.win(t, s7 - 0.2, to - 0.3, 0.6) * 0.75);
    const slope = P(t, tSlope - 0.1, tSlope + 0.2);
    roWall.wall.set(t, P(t, tStain - 0.6, tStain + 0.6) * (1 - P(t, tSlope - 0.2, tSlope + 0.5)));
    roDrip.drip.set(t, P(t, tDrip - 0.2, tDrip + 0.6) * (1 - P(t, to - 0.8, to - 0.2)));
    B.front.air(t, P(t, tAir - 0.3, tAir + 0.3) * (1 - P(t, s5 - 0.6, s5 - 0.1)));
    env.fs({ fins: finsP, slats: P(t, tScreen - 0.3, tScreen + 1.0) * (1 - P(t, s5 - 0.6, s5)), reveal: P(t, tRec - 0.3, tRec + 0.8) * (1 - P(t, s7 - 0.4, s7)),
      slope: t >= s7 - 0.3 ? slope : 1, fixGlow: U.win(t, tDrip, to, 0.4) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 3, 'Shade', from + 0.4);
    say(env, win(env, t, from + 3.6, s2) * f, 'STRONG SUN, HARD RAIN', 'shade is comfort', 'not decoration');
    say(env, win(env, t, s2 + 0.2, s3) * f, 'WHICH WAY IT FACES', 'Morning sun is easier', 'an east front', { kc: '#FFE3A0' });
    say(env, win(env, t, s3 + 0.2, s4) * f, 'A WEST FRONT', 'takes low, hot afternoon sun', 'straight into the windows', { kc: '#FF8A7A' });
    chip(env, 'low sun gets under', [13.2, 2.6, 21.6], win(env, t, tFlat - 0.2, s4) * f, RED, -16, 22);
    say(env, win(env, t, s4 + 0.2, s5) * f, 'BLOCK THE LOW SUN', 'Vertical fins or a slatted screen', 'air still passes through');
    chip(env, 'vertical fins', [16.4, 2.4, 21.2], win(env, t, tFins + 0.6, tScreen) * f, TEAL, -14, 22);
    chip(env, 'slatted screen', [13.2, 3.4, 21.2], win(env, t, tScreen + 0.8, s5) * f, TEAL, -14, 22);
    chip(env, 'air through', [12.6, 1.2, 13], win(env, t, tAir + 0.2, s5 - 0.2) * f, TEAL, 10, 22);
    say(env, win(env, t, s5 + 0.2, s6) * f, 'A SUNSHADE OVER EVERY WINDOW', 'keeps out high sun and rain', 'depth per side: ask your engineer');
    chip(env, 'sunshade', [13.2, 3.2, 21.4], win(env, t, tHigh + 0.4, s6) * f, TEAL, -16, 22);
    say(env, win(env, t, s6 + 0.2, s7) * f, 'A RECESSED WINDOW', 'the wall becomes its own shade');
    chip(env, 'its own shade', [19.2, 3.4, 12.4], win(env, t, tOwn - 0.4, s7) * f, TEAL, 16, 22);
    say(env, win(env, t, s7 + 0.2, s8) * f, 'FLAT LEDGES', 'water sits and stains the wall', null, { kc: '#FF8A7A' });
    chip(env, 'flat ledge', [19.2, 3.2, 21.6], win(env, t, tLedge + 0.2, s8) * f, RED, -14, 22);
    chip(env, 'stains', [21.6, 4.2, 15.5], win(env, t, tStain + 0.4, tSlope) * f, RED, 0, 22);
    say(env, win(env, t, s8 + 0.2, to) * f, 'SLOPE THE TOPS', 'and add a drip edge', 'ask your engineer before casting', { kc: '#9FE3D6' });
    chip(env, 'sloped top', [19.2, 3.2, 21.8], win(env, t, tSlope + 0.3, to) * f, TEAL, -14, 22);
    chip(env, 'drip edge', [19.2, 2.6, 18.6], win(env, t, tDrip + 0.4, to) * f, TEAL, 10, 22);
  }
  return { from, to, keys, update, draw, words: ['sun', 'west', 'fins', 'screen', 'sunshade', 'recessed', 'ledge', 'slope', 'drip'] };
}
