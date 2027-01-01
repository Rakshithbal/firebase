// Y52 chapter 1 — Scale (S1_1–S1_4). The title-block corner glows (orange frame; card "project · who drew it · date · revision"), orange chip
// "latest revision?"; a 3D north arrow stands up on the sheet, a small plot model appears beside the tile and the whole sheet (turned and a little
// smaller) turns to line up with it, teal chip "the rooms make sense"; the scale bar lifts and glows, card "the house, shrunk to fit the paper";
// a phone card with a ruler across a shrunken plan flashes red (✕ "prints get resized"), then the written dimension on the sheet lights teal.
// [VERIFY: how scales are usually shown on residential plans — engineer]. No scale ratio or number anywhere.
import { W, gcard, chip, win, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { corners: w('S1_1', 'corners'), tb: w('S1_1', 'title'), project: w('S1_1', 'project'), drew: w('S1_1', 'drew'), date: w('S1_1', 'date'), rev: w('S1_1', 'revision'), latest: w('S1_1', 'latest'),
    s2: tl.start('S1_2'), north: w('S1_2', 'north'), faces: w('S1_2', 'faces'), turn: w('S1_2', 'turn'), matches: w('S1_2', 'matches'), sense: w('S1_2', 'sense'),
    s3: tl.start('S1_3'), scale: w('S1_3', 'scale'), shrunk: w('S1_3', 'shrunk'), much: w('S1_3', 'much'), written: w('S1_3', 'written'), bar: w('S1_3', 'bar'),
    s4: tl.start('S1_4'), warning: w('S1_4', 'warning'), phone: w('S1_4', 'phone'), ruler: w('S1_4', 'ruler'), resized: w('S1_4', 'resized'), trust: w('S1_4', 'trust'), dims: w('S1_4', 'dimensions'), ask: w('S1_4', 'ask') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 14, yaw: -0.15, pitch: 0.5 })), HOLD(B.tb - 0.2, Object.assign({}, C.tblock, { s: 36, yaw: -0.25 })), HOLD(B.latest, Object.assign({}, C.tblock, { s: 38, yaw: -0.1 })),
    HOLD(B.s2 + 0.5, Object.assign({}, C.north, { s: 26, yaw: -0.3, fx: 7, fy: 8 })), HOLD(B.faces, Object.assign({}, C.north, { s: 26, yaw: -0.45, fx: 7, fy: 8 })),
    HOLD(B.turn - 0.3, { s: 12, yaw: -0.2, pitch: 0.7, tx: 1000, ty: 580, fx: 23, fy: 20, fz: 0 }), HOLD(B.sense - 0.4, { s: 12.5, yaw: -0.32, pitch: 0.7, tx: 1000, ty: 580, fx: 23, fy: 20, fz: 0 }),
    HOLD(B.s3 + 0.4, Object.assign({}, C.scale, { s: 34, yaw: -0.2 })), HOLD(B.written - 0.3, Object.assign({}, C.scale, { s: 36, yaw: -0.05 })),
    HOLD(B.s4 + 0.6, P.boardCam(P.boards.phone, { s: 38, yaw: -0.35, tx: 1180, ty: 540 })), HOLD(B.resized + 0.4, P.boardCam(P.boards.phone, { s: 39, yaw: -0.2, tx: 1180, ty: 540 })),
    HOLD(B.trust + 0.1, Object.assign({}, C.top, { s: 17, yaw: -0.45, pitch: 0.55, fx: 9, fy: 21, tx: 1140 })), HOLD(to + 0.3, Object.assign({}, C.top, { s: 17, yaw: -0.3, pitch: 0.55, fx: 9, fy: 21, tx: 1140 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.titleBlock.set(pr(t, B.tb - 0.3, B.tb + 0.3) * (1 - pr(t, B.s2 - 0.2, B.s2 + 0.3)));
    // north arrow + the sheet turns to match the plot model
    const na = pr(t, B.north - 0.3, B.north + 0.5) * (1 - pr(t, B.s3 - 0.2, B.s3 + 0.4)); P.north.set(na);
    const mm = pr(t, B.faces - 0.4, B.faces + 0.4) * (1 - pr(t, B.s3 - 0.2, B.s3 + 0.4)); P.mini.set(mm); if (mm > 0.01) env.setCity(0.22 - 0.2 * mm);
    const off = pr(t, B.faces, B.turn) * (1 - pr(t, B.sense, B.s3));   // the sheet shrinks a little and sits turned
    const ang = -0.62 * pr(t, B.faces, B.turn) * (1 - pr(t, B.turn, B.matches + 0.5));
    P.sheet.turn(ang, 1 - 0.18 * ease(off), 0.6 * off);
    P.scaleBar.set(pr(t, B.scale - 0.3, B.scale + 0.4) * (1 - pr(t, B.s4 - 0.2, B.s4 + 0.3)), win(env, t, B.written + 0.4, B.s4));
    // phone + ruler, red flash, then the written dimension lights teal
    P.boards.phone.set(pr(t, B.warning - 0.2, B.warning + 0.4) * (1 - pr(t, B.trust - 0.2, B.trust + 0.3)));
    P.boards.phone.ruler.visible = t > B.ruler - 0.4; P.boards.phone.flash(win(env, t, B.resized - 0.1, B.trust - 0.2) * (0.75 + 0.25 * Math.sin(t * 12)));
    P.dims.left.set(pr(t, B.trust - 0.1, B.dims), TEAL);
  }
  const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, x)));
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Scale', from + 0.4);
    const ta = win(env, t, B.tb + 0.2, B.s2 - 0.1) * f;
    gcard(env, ta, 'TITLE BLOCK', [['project', INK, pr(t, B.project - 0.2, B.project + 0.1)], ['who drew it', INK, pr(t, B.drew - 0.2, B.drew + 0.1)], ['date', INK, pr(t, B.date - 0.2, B.date + 0.1)], ['revision', INK, pr(t, B.rev - 0.2, B.rev + 0.1)]], { size: 42 });
    chip(env, 'latest revision?', [23, 7.6, 1.2], win(env, t, B.latest - 0.2, B.s2) * f, BRAND.orange, 28);
    chip(env, 'north arrow', [4.2, 3.9, 4.6], win(env, t, B.north + 0.3, B.turn - 0.3) * f, BRAND.orange, 26);
    chip(env, 'your plot on site', [37.5, 22, 7.5], win(env, t, B.faces + 0.5, B.s3 - 0.2) * f, '#5A2A12', 24);
    chip(env, 'the rooms make sense', [15, 22, 2.5], win(env, t, B.sense - 0.4, B.s3) * f, TEAL, 26);
    const sa = win(env, t, B.shrunk - 0.3, B.s4 - 0.2) * f;
    gcard(env, sa, 'SCALE', [['the house, shrunk', INK], ['to fit the paper', INK], ['written, or a small bar', BRAND.orange, pr(t, B.written - 0.3, B.written)]], { size: 44 });
    if (t > B.resized - 0.2 && t < B.trust) { const p = env.scr(25.5, -1.6, 9); cross(env.ctx, p[0] + 170, p[1] - 160, pr(t, B.resized, B.resized + 0.4) * f, RED, 2.2); }
    chip(env, 'prints get resized', [25.5, -1.6, 15.2], win(env, t, B.resized, B.trust) * f, RED, 26);
    const wa = win(env, t, B.trust, to) * f;
    gcard(env, wa, 'TRUST', [['the written dimensions', TEAL], ['ask if one is missing', INK, pr(t, B.ask - 0.3, B.ask)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['corners', 'title', 'block', 'revision', 'latest', 'north', 'arrow', 'turn', 'scale', 'bar', 'ruler', 'resized', 'trust', 'written', 'dimensions'] };
};
