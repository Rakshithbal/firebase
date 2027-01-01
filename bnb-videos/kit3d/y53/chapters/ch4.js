// Y53 chapter 4 — Inspections (S4_1–S4_6). No clipboard anywhere: a brick wall rises over a cluster of pipes in red and hides them. S4_2 rewind: an
// inspection clipboard appears ("your own engineer, independent of the contractor"); S4_3–S4_4 four hold points line up at the front (foundation pit ·
// steel before the pour · pipes + wires · waterproofing), each glows amber and waits until the inspection torch passes over it and it turns teal;
// S4_5 the contractor calls, waits for the go-ahead; S4_6 a site diary opens with blank dated rows and a dated-photo card clips beside it.
// [VERIFY: key inspection points before work is covered; an independent engineer for the owner (engineer)]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o), HPX = S.at.HPX, HPY = S.at.HPY;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), leave: w('S4_1', 'leave'), person: w('S4_1', 'person'), approving: w('S4_1', 'approving'),
    s2: tl.start('S4_2'), inspect: w('S4_2', 'inspect'), engineer: w('S4_2', 'engineer'), independent: w('S4_2', 'independent'),
    s3: tl.start('S4_3'), check: w('S4_3', 'check'), agreement: w('S4_3', 'agreement'), covered: w('S4_3', 'covered'),
    s4: tl.start('S4_4'), pit: w('S4_4', 'pit'), steel: w('S4_4', 'steel'), pipes: w('S4_4', 'pipes'), water: w('S4_4', 'waterproofing'), e4: tl.end('S4_4'),
    s5: tl.start('S4_5'), calls: w('S4_5', 'calls'), waits: w('S4_5', 'waits'), go: w('S4_5', 'goahead'),
    s6: tl.start('S4_6'), diary: w('S4_6', 'diary'), dated: w('S4_6', 'dated'), hidden: w('S4_6', 'hidden'), welcomes: w('S4_6', 'welcomes'), refuses: w('S4_6', 'refuses') };
  const HT = [B.pit, B.steel, B.pipes, B.water];           // each hold point glows amber on its word
  const OK = [B.steel - 0.3, B.pipes - 0.3, B.water - 0.2, B.e4 + 0.3];   // … and turns teal when the torch has checked it
  const keys = [HOLD(from + 0.6, cam(K.pipes, { s: 36, yaw: -0.45 })), HOLD(B.person - 0.3, cam(K.pipes, { s: 44, yaw: -0.1 })),
    HOLD(B.s2 + 0.3, cam(K.strip, { s: 32, yaw: 0.3, fx: 24, fy: 11, fz: 3 })), HOLD(B.independent - 0.3, cam(K.strip, { s: 38, yaw: 0.45, fx: 26, fy: 10, fz: 3 })),
    HOLD(B.s3 + 0.2, cam(K.holds, { s: 30, yaw: -0.3, fz: 0.6, ty: 560 })), HOLD(B.pit - 0.5, cam(K.holds, { s: 40, yaw: -0.25, fx: 9.5 })), HOLD(B.pipes - 0.6, cam(K.holds, { s: 40, yaw: 0.15, fx: 20.5 })),
    HOLD(B.s5 + 0.2, cam(K.holds, { s: 30, yaw: 0.25 })), HOLD(B.s6 + 0.2, cam(K.boards, { s: 38, yaw: -0.2, fx: 14, fy: 3, fz: 2.2 })), HOLD(B.welcomes - 0.3, cam(K.boards, { s: 36, yaw: 0.2, fx: 14.5, fy: 3, fz: 2.2 })), HOLD(to + 0.5, cam(K.boards, { s: 35, yaw: 0.3, fx: 14.5, fy: 3, fz: 2.2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const rw = P(t, B.s2 - 0.2, B.s2 + 0.6);
    S.house.set(2.5);
    S.pipes.set(P(t, from + 0.3, from + 1.0) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.4)), P(t, B.leave, B.approving) * (1 - rw), P(t, B.person, B.approving) * (1 - rw));
    S.clip.set(P(t, B.inspect - 0.5, B.inspect + 0.1) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.4)));
    const n = OK.reduce((a, t0) => a + P(t, t0, t0 + 0.4), 0); S.clip.redraw('k' + Math.round(n * 6), n);
    const ha = P(t, B.check - 0.4, B.covered) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.4));
    S.holds.set(ha, HT.map((t0, i) => [P(t, t0 - 0.2, t0 + 0.2), P(t, OK[i], OK[i] + 0.4)]));
    // torch: moves to each hold point once it glows, shines, moves on
    let tx = HPX[0]; for (let i = 0; i < 4; i++) tx = i === 0 ? HPX[0] : tx + (HPX[i] - HPX[i - 1]) * U.easeInOut(P(t, HT[i] - 0.3, HT[i] + 0.4));
    S.torch.set(P(t, B.pit - 0.8, B.pit - 0.2) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.8)), tx, HPY);
    S.diary.set(P(t, B.diary - 0.5, B.diary + 0.1) * f); S.diary.redraw('d' + Math.round(P(t, B.diary, B.refuses) * 8 * 6), P(t, B.diary, B.refuses) * 8);
    S.dphoto.set(P(t, B.dated - 0.4, B.dated + 0.2) * f);
    env.counter(4, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const rw = P(t, B.s2 - 0.3, B.s2);
    env.chapterCard(t, 4, 'Inspections', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.leave - 0.3, B.leave)), 'MISTAKE FOUR', [['no one checking the work', '#FFD2CA']]);
    note(env, P(t, B.leave - 0.2, B.leave + 0.2) * (1 - rw), 'LEFT TO THE CONTRACTOR', [['the person doing the work', INK], ['shouldn\'t be the only one approving it', '#FFD2CA', P(t, B.approving - 0.5, B.approving)]], { w: 700 });
    chip(env, 'hidden, unchecked', S.pipes.at, P(t, B.approving - 0.3, B.approving + 0.1) * (1 - rw), RED, 10, 26);
    note(env, P(t, B.inspect - 0.4, B.inspect) * (1 - P(t, B.s3 - 0.3, B.s3)), 'BEFORE YOU HIRE', [['decide who will inspect for you', TEAL], ['your own engineer, independent', INK, P(t, B.independent - 0.5, B.independent)]], { w: 660 });
    note(env, P(t, B.check - 0.4, B.check) * (1 - P(t, B.s5 - 0.3, B.s5)), 'CHECK POINTS IN THE AGREEMENT', [['before work gets covered', BRAND.orange, P(t, B.covered - 0.4, B.covered)]], { w: 680 });
    S.holds.name.forEach((s, i) => chip(env, s, S.holds.at(i), P(t, HT[i] - 0.2, HT[i] + 0.2) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.6)), P(t, OK[i], OK[i] + 0.3) > 0.5 ? TEAL : '#B8741E', 24, 22));
    note(env, P(t, B.calls - 0.4, B.calls) * (1 - P(t, B.s6 - 0.3, B.s6)), 'AT EACH POINT', [['the contractor calls your engineer', INK], ['and waits for the go-ahead', TEAL, P(t, B.waits - 0.4, B.waits)]], { w: 680 });
    note(env, P(t, B.diary - 0.4, B.diary) * (1 - P(t, B.welcomes - 0.5, B.welcomes - 0.1)), 'KEEP A SIMPLE SITE DIARY', [['dated photos of anything hidden later', TEAL, P(t, B.dated - 0.4, B.dated)]], { w: 700 });
    note(env, P(t, B.welcomes - 0.3, B.welcomes + 0.1) * f, 'A GOOD CONTRACTOR', [['welcomes inspections', TEAL], ['if one refuses, that tells you something', INK, P(t, B.refuses - 0.4, B.refuses)]], { w: 700 });
  }
  return { from, to, keys, update, draw, words: ['checking', 'approving', 'inspect', 'independent', 'covered', 'pit', 'steel', 'pipes', 'waterproofing', 'goahead', 'diary', 'dated', 'welcomes', 'refuses'] };
};
