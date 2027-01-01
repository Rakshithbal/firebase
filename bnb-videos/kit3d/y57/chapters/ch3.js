// Y57 chapter 3 — Approvals (S3_1–S3_5). The APPROVED LAYOUT PLAN board on its easel rises behind the plot; a magnifier finds one plot and it glows
// teal ("your plot number"); S3_2 a "residential" chip ticks; S3_3 a built house rises on the plot, the ghost plan outline (teal lines) appears, one
// extra room glows red ("not on the plan"); S3_4 the blank approvals stamp presses down on a blank card (teal ring, no text); S3_5 a grey "broker says"
// bubble fades and "confirm with the authority" ticks; "Approvals" ticks teal. [VERIFY: which approvals to check (layout approval, land use, building
// plan) and their correct names; checking whether a plan can be approved — local authority / advocate]
import { W, chip, note, pill, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { appr: w('S3_1', 'approvals'), layout: w('S3_1', 'layout'), plan: w('S3_1', 'plan'), find: w('S3_1', 'find'), number: w('S3_1', 'number'), s2: tl.start('S3_2'), use: w('S3_2', 'use'), res: w('S3_2', 'residential'),
    s3: tl.start('S3_3'), built: w('S3_3', 'built'), bplan: w('S3_3', 'plan'), compare: w('S3_3', 'compare'), actually: w('S3_3', 'actually'), s4: tl.start('S3_4'), commit: w('S3_4', 'commit'), auth: w('S3_4', 'authority'),
    arch: w('S3_4', 'architect'), approved: w('S3_4', 'approved'), s5: tl.start('S3_5'), confirm: w('S3_5', 'confirm'), auth2: w('S3_5', 'authority'), broker: w('S3_5', "broker's"), word: w('S3_5', 'word') };
  env.tickAt[2] = B.word + 0.2;
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.wide, { s: 22, yaw: -0.4, fy: 26, ty: 560 })), HOLD(B.layout - 0.2, Object.assign({}, K.easel, { s: 56, yaw: -0.3 })),
    HOLD(B.number - 0.4, Object.assign({}, K.easel, { s: 74, yaw: -0.2, fx: 15.6, fz: 4.6 })), HOLD(B.s3 - 0.2, Object.assign({}, K.plot, { s: 40, yaw: -0.5, fy: 19, fz: 2.5 })),
    HOLD(B.actually - 0.3, Object.assign({}, K.plot, { s: 46, yaw: -0.3, fx: 16.5, fy: 18.5, fz: 2.5 })), HOLD(B.auth - 0.2, Object.assign({}, K.easel, { s: 50, fx: 19.5, fy: 31.5, fz: 3.5, yaw: -0.35 })),
    HOLD(B.broker - 0.4, Object.assign({}, K.easel, { s: 62, fx: 11.5, fy: 29, fz: 5.5, yaw: -0.35 })), HOLD(to + 0.5, Object.assign({}, K.board, { s: 46, fx: 21, fy: 30, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.layout.set(P(t, B.layout - 0.6, B.layout + 0.1), P(t, B.number - 0.2, B.number + 0.4), 0);
    const mg = P(t, B.find - 0.6, B.find - 0.2) * (1 - P(t, B.s2 + 0.4, B.s2 + 0.8)), lens = G.layout.lens(), mu = U.easeOut(P(t, B.find - 0.2, B.number));
    G.magnifier.set(mg, [U.lerp(lens[0] - 2.2, lens[0], mu), U.lerp(lens[1] + 0.4, lens[1], mu), U.lerp(lens[2] + 1.4, lens[2], mu)], 0.14);
    const hs = P(t, B.built - 0.5, B.built + 0.2) * (1 - P(t, to - 1.2, to - 0.5));
    G.builtHouse.set(hs, P(t, B.bplan - 0.2, B.bplan + 0.5), P(t, B.compare, B.actually), 0.5 + 0.5 * Math.sin(t * 6));
    G.stamp.set(P(t, B.auth - 0.6, B.auth), P(t, B.approved - 0.5, B.approved + 0.4));
    const bb = G.wide[1]; bb.paint('broker', (x, cw, ch) => G.paint.bubble(x, cw, ch, 'broker says\u2026', 1));
    bb.set(P(t, B.broker - 0.5, B.broker) * (1 - P(t, B.word + 0.2, B.word + 0.9)), [9.6, 28.5, 7.0], { w: 3.6, rotY: 0.35, tilt: -0.1, alpha: 1 - 0.6 * P(t, B.word - 0.2, B.word + 0.6) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Approvals', from + 0.4);
    note(env, P(t, B.layout - 0.4, B.layout) * (1 - P(t, B.s2 - 0.3, B.s2)), 'IN A LAYOUT?', [['ask for the approved layout plan', INK, P(t, B.plan - 0.4, B.plan)], ['find your plot number on it', '#7FE0D6', P(t, B.find - 0.4, B.find)]], { w: 700 });
    chip(env, 'your plot', G.layout.hlAt(), P(t, B.number, B.number + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 60, 22);
    note(env, P(t, B.use - 0.4, B.use) * (1 - P(t, B.s3 - 0.3, B.s3)), 'LAND USE', [['suits what you want?', INK]]);
    { const p = env.scr(...G.layout.top()); pill(env, 'residential \u2713', p[0], p[1] - 10, P(t, B.res, B.res + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 30); }
    note(env, P(t, B.built - 0.4, B.built) * (1 - P(t, B.s4 - 0.3, B.s4)), 'A BUILT HOUSE?', [['ask for the approved building plan', INK, P(t, B.bplan - 0.5, B.bplan)], ['compare it with what\u2019s built', BRAND.orange, P(t, B.compare - 0.4, B.compare)]], { w: 720 });
    chip(env, 'plan outline', G.builtHouse.top(), P(t, B.bplan + 0.3, B.bplan + 0.6) * (1 - P(t, B.compare, B.compare + 0.3)), TEAL, 10, 22);
    chip(env, 'not on the plan', G.builtHouse.extra(), P(t, B.actually, B.actually + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 10, 24);
    note(env, P(t, B.commit - 0.4, B.commit) * (1 - P(t, B.s5 - 0.3, B.s5)), 'BEFORE YOU COMMIT, ASK', [['your local authority, or an architect', INK, P(t, B.auth - 0.4, B.auth)], ['can a plan be approved here?', '#7FE0D6', P(t, B.approved - 0.5, B.approved)]], { kc: TEAL, w: 720 });
    note(env, P(t, B.confirm - 0.4, B.confirm) * f, 'CONFIRM APPROVALS', [['with the authority', '#7FE0D6'], ['not on a broker\u2019s word', INK, P(t, B.broker - 0.4, B.broker)]], { kc: TEAL, sub: '[confirm with the local authority / your advocate]' });
  }
  return { from, to, keys, update, draw, words: ['approvals', 'layout', 'number', 'residential', 'built', 'compare', 'authority', 'architect', 'approved', "broker's"] };
};
