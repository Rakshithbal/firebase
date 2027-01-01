// Y51 chapter 6 — Close (S6_1–S6_3). The open home settles between its neighbours (court, yard, passage, low wall + grille); the sightline and
// the courtyard sun shaft pulse once; each point lights its prop (the strips glow teal, the vents, the sightline, the court, the grille front);
// the checklist 3D board (every strip gets a job · walls only for privacy · one long view · a side courtyard · borrowed light · an open front)
// lands in front; then the framework's BNB end card. "Confirm with your engineer and local authority".
import { W, gcard, win, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, T } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { bigger: w('S6_1', 'bigger'), strip: w('S6_1', 'strip'), job: w('S6_1', 'job'), walls: w('S6_1', 'walls'), privacy: w('S6_1', 'privacy'),
    s2: tl.start('S6_2'), view: w('S6_2', 'view'), light: w('S6_2', 'light'), top: w('S6_2', 'top'), front: w('S6_2', 'front'),
    s3: tl.start('S6_3'), eng: w('S6_3', 'engineer'), auth: w('S6_3', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.hero, { s: 19.8, yaw: -0.85 })), HOLD(B.s2 - 0.3, Object.assign({}, C.hero, { s: 19.8, yaw: -0.55 })),
    HOLD(B.s2 + 0.9, P.boardCam(P.boards.check, { s: 34, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.s3 + 0.3, P.boardCam(P.boards.check, { s: 35, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.s3 + 1.5, Object.assign({}, C.hero, { s: 19.8, yaw: -0.4, tx: 1200 })), HOLD(to, Object.assign({}, C.hero, { s: 19.8, yaw: -0.2, tx: 1200 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    P.courtFill.set(0); P.court.set(1, 1); P.parking.scoot.set(1); P.house.ground.doors[0].open = 0.8;
    const sj = win(env, t, B.strip - 0.2, B.walls);
    ['front', 'back', 'left'].forEach((k) => P.strips[k].set(sj, 0.7 * sj, TEAL));
    P.vents.set(win(env, t, B.walls - 0.2, B.s2 + 0.3), win(env, t, B.walls, B.s2 + 0.3));
    P.sight.set(pr(t, from + 0.6, from + 1.8) * (1 - pr(t, B.strip - 0.3, B.strip)) + win(env, t, B.view - 0.3, B.light + 0.2), 0, U.bump(t, from + 2.0, 0.6) + win(env, t, B.view, B.light + 0.2));
    P.boards.check.set(pr(t, B.s2 + 0.5, B.s2 + 1.0) * (1 - pr(t, B.s3 + 1.2, B.s3 + 1.6)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    const da = win(env, t, B.bigger - 0.6, B.s2 + 0.3) * f;
    gcard(env, da, 'A GOOD 25×40', [['feels bigger than it is', BRAND.orange], ['every open strip gets a job', INK, pr(t, B.job - 0.3, B.job)], ['walls only for privacy', INK, pr(t, B.privacy - 0.3, B.privacy)]], { size: 42 });
    const ca = win(env, t, B.s3 + 1.2, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your engineer', ['confirm with your local authority', BRAND.orange, pr(t, B.auth - 0.5, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['bigger', 'strip', 'job', 'walls', 'privacy', 'view', 'light', 'top', 'front', 'engineer', 'authority'] };
};
