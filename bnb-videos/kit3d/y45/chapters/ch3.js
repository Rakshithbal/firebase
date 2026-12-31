// Y45 chapter 3 — Light (S3_1–S3_5). Blind side walls grey out between the neighbour blocks; three orange arrows label the light sources: front,
// back, top; the front and back windows glow; the middle stays dark until the light well opens and a sun shaft drops onto the dining area; a cover
// on posts (open sides) slides over the well and rain stops on it; 3D board "light well: how big? how covered? ask your engineer"; S3_4 a skylight
// over the stair (upper floor ghost) and light falls through both floors; S3_5 the doors swing into line and a teal breeze arrow crosses the house;
// warm red arrows rise out of the high vent while a cool teal arrow enters low. [VERIFY: light-well size, cover, rules — engineer / local
// authority; stack ventilation — engineer / architect]. No sizes.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { breaks: w('S3_1', 'breaks'), blind: w('S3_1', 'blind'), three: w('S3_1', 'three'), front: w('S3_1', 'front'), back: w('S3_1', 'back'), top: w('S3_1', 'top'),
    s2: tl.start('S3_2'), easy: w('S3_2', 'easy'), living: w('S3_2', 'living'), bedroom: w('S3_2', 'bedroom'), windows: w('S3_2', 'windows'),
    s3: tl.start('S3_3'), help: w('S3_3', 'help'), well: w('S3_3', 'well'), cut: w('S3_3', 'cut'), sun: w('S3_3', 'sun'), kitchen: w('S3_3', 'kitchen'), cover: w('S3_3', 'cover'), rain: w('S3_3', 'rain'), out: w('S3_3', 'out'),
    eng: w('S3_3', 'engineer'), rules: w('S3_3', 'rules'),
    s4: tl.start('S3_4'), stair: w('S3_4', 'staircase'), source: w('S3_4', 'source'), skylight: w('S3_4', 'skylight'), pull: w('S3_4', 'pull'), floors: w('S3_4', 'floors'),
    s5: tl.start('S3_5'), air: w('S3_5', 'air'), door: w('S3_5', 'door'), inside: w('S3_5', 'inside'), window: w('S3_5', 'window'), breeze: w('S3_5', 'breeze'), cross: w('S3_5', 'cross'),
    hot: w('S3_5', 'hot'), rises: w('S3_5', 'rises'), vent: w('S3_5', 'vent'), escape: w('S3_5', 'escape'), cooler: w('S3_5', 'cooler'), below: w('S3_5', 'below') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 16, yaw: -0.75 })), HOLD(B.three - 0.3, Object.assign({}, C.hero, { s: 16, yaw: -0.55 })),
    HOLD(B.three + 0.6, Object.assign({}, C.wide, { s: 15, yaw: -0.35, pitch: 0.98, tx: 1150, fz: 5 })), HOLD(B.s2 - 0.3, Object.assign({}, C.wide, { s: 15, yaw: -0.5, pitch: 0.98, tx: 1150, fz: 5 })),
    HOLD(B.s2 + 0.6, Object.assign({}, C.front, { s: 21, yaw: -0.25, fy: 12 })), HOLD(B.bedroom - 0.3, Object.assign({}, C.front, { s: 21, yaw: -0.35, fy: 13 })),
    HOLD(B.s3 + 0.3, Object.assign({}, C.mid, { s: 22, yaw: -0.5 })), HOLD(B.cover - 0.4, Object.assign({}, C.mid, { s: 22, yaw: -0.35 })),
    HOLD(B.cover + 0.6, Object.assign({}, C.mid, { s: 24, yaw: -0.6, pitch: 0.95, fz: 5 })), HOLD(B.eng - 0.4, Object.assign({}, C.mid, { s: 24, yaw: -0.45, pitch: 0.95, fz: 5 })),
    HOLD(B.eng + 0.6, P.boardCam(P.boards.well, { yaw: -0.25, tx: 1260 })), HOLD(B.s4 - 0.3, P.boardCam(P.boards.well, { yaw: -0.38, tx: 1260 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.ghost, { s: 27, fx: 16, fy: 15, fz: 6, yaw: 0.55, pitch: 1.0, tx: 1150 })), HOLD(B.s5 - 0.3, Object.assign({}, C.ghost, { s: 27, fx: 16, fy: 15, fz: 6, yaw: 0.35, pitch: 1.0, tx: 1150 })),
    HOLD(B.s5 + 0.9, Object.assign({}, C.top, { s: 15, yaw: -0.25, pitch: 0.7, fz: 2 })), HOLD(B.hot - 0.4, Object.assign({}, C.top, { s: 15, yaw: -0.4, pitch: 0.7, fz: 2 })),
    HOLD(B.hot + 0.6, Object.assign({}, C.mid, { s: 27, yaw: 0.9, pitch: 1.1, fx: 12.7, fy: 24, fz: 6, tx: 1150 })), HOLD(to + 0.3, Object.assign({}, C.mid, { s: 27, yaw: 0.75, pitch: 1.1, fx: 12.7, fy: 24, fz: 6, tx: 1150 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.neighbours.set(0.6 - 0.18 * pr(t, B.s2 + 0.6, B.s3), 1);
    P.blind.set(pr(t, B.blind - 0.3, B.blind + 0.4) * (1 - pr(t, B.s2 + 0.6, B.s2 + 1.2)));
    const srcOff = 1 - pr(t, B.s3 + 0.4, B.s3 + 1.0);
    P.sources.set(pr(t, B.front - 0.2, B.front + 0.4) * srcOff, pr(t, B.back - 0.2, B.back + 0.4) * srcOff, pr(t, B.top - 0.2, B.top + 0.4) * srcOff * (1 - pr(t, B.s2, B.s2 + 0.5)) + pr(t, B.well - 0.4, B.well) * (1 - pr(t, B.cover - 0.3, B.cover)));
    const endsA = [pr(t, B.easy - 0.4, B.living + 0.2), pr(t, B.easy - 0.2, B.bedroom + 0.2)].map((v) => v * (1 - pr(t, B.s4 - 0.4, B.s4 + 0.4)));
    P.dark.set(0, pr(t, B.s3 - 0.2, B.help) * (1 - pr(t, B.well, B.sun)), endsA);
    P.house.glowWindows(0.6 * win(env, t, B.living, B.s3 + 0.5));
    P.well.set(pr(t, B.well - 0.2, B.sun + 0.2), pr(t, B.cover - 0.2, B.cover + 0.6) * (1 - pr(t, B.s4 - 0.3, B.s4 + 0.3)), win(env, t, B.rain - 0.2, B.eng - 0.2), t);
    if (t > B.s4 - 0.3) P.well.set(1, pr(t, B.s5 + 0.2, B.s5 + 0.9), 0, t);   // well stays open; cover returns for the vent
    P.vent.set(win(env, t, B.out - 0.2, B.eng - 0.3) * 0.6 + pr(t, B.rises - 0.3, B.vent + 0.4));
    P.boards.well.set(pr(t, B.eng - 0.1, B.eng + 0.4) * (1 - pr(t, B.s4 + 0.3, B.s4 + 0.7)));
    // the stair as a light source (upper floor ghost)
    const g = pr(t, B.s4 - 0.2, B.s4 + 0.6) * (1 - pr(t, B.s5 + 0.2, B.s5 + 0.8));
    P.ghost.set(g, 0.7); P.stair.set(g, 1, TEAL); P.skylight.set(pr(t, B.skylight - 0.4, B.skylight + 0.3) * (1 - pr(t, B.s5 + 0.2, B.s5 + 0.8)), pr(t, B.pull - 0.2, B.floors + 0.4) * (1 - pr(t, B.s5 + 0.2, B.s5 + 0.8)));
    // air
    const doorsLine = pr(t, B.door - 0.3, B.window + 0.2); P.house.ground.doors.forEach((d, i) => (d.open = 0.06 + 0.84 * doorsLine * (i === 4 ? 0 : 1)));
    P.breeze.set(pr(t, B.breeze - 0.4, B.cross + 0.6) * (1 - pr(t, B.hot + 0.2, B.hot + 0.8)), pr(t, B.cooler - 0.2, B.below + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Light and air', from + 0.4);
    chip(env, 'blind side walls', [18.8, 20, 6.4], win(env, t, B.blind, B.three + 0.3) * f, '#5B6676', 24);
    const sa = win(env, t, B.front, B.s3 + 0.6) * f;
    chip(env, 'front', [10, -4.5, 10.6], sa, BRAND.orange, 26); chip(env, 'back', [10, 44.5, 10.6], sa * pr(t, B.back, B.back + 0.2), BRAND.orange, 26); chip(env, 'top', [12.7, 24.75, 19.3], sa * pr(t, B.top, B.top + 0.2) * (1 - pr(t, B.s2, B.s2 + 0.5)), BRAND.orange, 26);
    const ta = win(env, t, B.three - 0.1, B.s2 - 0.1) * f;
    gcard(env, ta, 'LIGHT COMES FROM', [['the front', INK, pr(t, B.front - 0.2, B.front)], ['the back', INK, pr(t, B.back - 0.2, B.back)], ['the top', BRAND.orange, pr(t, B.top - 0.2, B.top)]], { size: 44 });
    chip(env, 'good windows', [10, 11, 5.5], win(env, t, B.windows - 0.6, B.s3) * f, '#B8862F'); chip(env, 'good windows', [10, 38, 5.5], win(env, t, B.windows - 0.4, B.s3) * f, '#B8862F');
    chip(env, 'dark middle', [7.4, 24.8, 6.5], win(env, t, B.help - 0.4, B.sun) * f, '#2A3B52', 26);
    chip(env, 'light well', [12.7, 24.75, 11], win(env, t, B.well, B.cover) * f, BRAND.orange, 26); chip(env, 'sun + sky', [7.4, 24.8, 5], win(env, t, B.sun, B.cover) * f, '#B8862F');
    chip(env, 'cover with open sides', [12.7, 24.75, 9.6], win(env, t, B.cover + 0.4, B.eng) * f, TEAL, 24);
    chip(env, 'skylight', [16.9, 14.5, 14.2], win(env, t, B.skylight, B.s5) * f, BRAND.orange, 26); chip(env, 'light through both floors', [16.9, 10.5, 9.5], win(env, t, B.floors - 0.6, B.s5) * f, '#B8862F', 24);
    const aa = win(env, t, B.door - 0.2, B.hot - 0.1) * f;
    gcard(env, aa, 'LINE UP', [['front door', INK, pr(t, B.door - 0.2, B.door)], ['inside doors', INK, pr(t, B.inside - 0.2, B.inside)], ['a back window', INK, pr(t, B.window - 0.2, B.window)], ['a breeze crosses the house', TEAL, pr(t, B.breeze - 0.2, B.breeze + 0.1)]], { size: 40 });
    chip(env, 'warm air out, high', [12.7, 24.75, 11], win(env, t, B.vent - 0.3, to) * f, RED, 24); chip(env, 'cool air in, low', [8.5, 1.5, 3.4], win(env, t, B.cooler, to) * f, TEAL, 24);
    const ha = win(env, t, B.hot - 0.1, to) * f;
    gcard(env, ha, 'HOT AIR RISES', [['a high vent lets it escape', INK], ['cooler air comes in below', TEAL, pr(t, B.cooler - 0.3, B.cooler)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['blind', 'front', 'back', 'top', 'windows', 'middle', 'well', 'sun', 'cover', 'rain', 'engineer', 'staircase', 'skylight', 'air', 'breeze', 'vent', 'cooler'] };
};
