// Y62 chapter 4 — Joints (S4_1–S4_6). Three joint stations rise in front of the house, "most leaks start at a joint" (S4_1). Solvent cement
// (CPVC / uPVC, S4_2–3): the pipe end is cut square (orange ring, offcut drops), cleaned (pad swipe), coated (yellow band), pushed into the coupler,
// "let it set" (no time). Heat fusion (PPR, S4_4): a generic heating tool comes down, pipe and fitting glow, the tool lifts, they press into one
// piece (teal); a cut-through board: one piece (teal) vs a hidden gap (red) (S4_5). Plastic to a metal tap (S4_6): tape on a forced thread flashes
// red, then a proper adapter fitting clicks in (teal).
// [VERIFY: solvent-cement steps + letting it set (no times); heat fusion and poor-fusion risks; proper transition / adapter fittings — plumber / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.at;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), joint: w('S4_1', 'joint'), s2: tl.start('S4_2'), solv: w('S4_2', 'solvent'), s3: tl.start('S4_3'), cut: w('S4_3', 'cut'), clean: w('S4_3', 'cleaned'), coat: w('S4_3', 'coated'),
    push: w('S4_3', 'pushed'), set: w('S4_3', 'set'), s4: tl.start('S4_4'), fus: w('S4_4', 'fusion'), tool: w('S4_4', 'heating'), soft: w('S4_4', 'softens'), press: w('S4_4', 'pressed'), piece: w('S4_4', 'piece'),
    s5: tl.start('S4_5'), strong: w('S4_5', 'strong'), hurry: w('S4_5', 'hurry'), weak: w('S4_5', 'weak'), s6: tl.start('S4_6'), meet: w('S4_6', 'meet'), metal: w('S4_6', 'metal'), adapter: w('S4_6', 'adapter'), tape: w('S4_6', 'tape') };
  const jc = (x, o = {}) => cam(K.joint, Object.assign({ fx: x }, o));
  const keys = [HOLD(from + 0.6, cam(K.samples, { s: 40, yaw: -0.2, fy: A.JY })), HOLD(B.s2 + 0.1, jc(8.6, { s: 66, yaw: -0.18 })), HOLD(B.cut - 0.2, jc(9.2, { s: 92, yaw: -0.1, tx: 1160 })),
    HOLD(B.push - 0.3, jc(9.6, { s: 86, yaw: 0.05, tx: 1160 })), HOLD(B.s4 + 0.1, jc(16, { s: 78, yaw: -0.12, fz: A.JZ + 1.0 })), HOLD(B.press - 0.2, jc(16, { s: 92, yaw: 0.02, fz: A.JZ + 0.6 })),
    HOLD(B.s5 + 0.1, cam(K.board, { fx: 15.4, fy: A.BYC - 1.6, s: 80, fz: 2.0, yaw: -0.05 })), HOLD(B.s6 + 0.1, jc(22.6, { s: 80, yaw: -0.15, fz: A.JZ + 0.5 })), HOLD(B.adapter - 0.3, jc(22.6, { s: 96, yaw: 0.0, fz: A.JZ + 0.4 })),
    HOLD(to + 0.5, jc(22.6, { s: 94, yaw: 0.06, fz: A.JZ + 0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.lines.all(1); C.lines.look([0, 0, 0, 0], [0.4, 0.4, 0.4, 0.4]);
    const st = (d) => P(t, B.s1 + 0.3 + d, B.s1 + 1.0 + d);
    C.solvent.set({ p: st(0), cut: P(t, B.cut - 0.1, B.cut + 0.9), clean: P(t, B.clean - 0.3, B.clean + 0.4), coatK: P(t, B.coat - 0.2, B.coat + 0.4), push: P(t, B.push - 0.1, B.push + 0.5), glow: P(t, B.set - 0.3, B.set + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) });
    C.fusion.set({ p: st(0.25), tool: P(t, B.s4 + 0.2, B.s4 + 0.9) * (1 - P(t, B.press - 0.5, B.press)), heat: P(t, B.tool, B.soft + 0.4) * (1 - P(t, B.press + 0.3, B.press + 0.8)), press: P(t, B.press - 0.2, B.press + 0.3), glow: P(t, B.piece - 0.2, B.piece + 0.3) });
    C.adapter.set({ p: st(0.5), tape: P(t, B.metal - 0.3, B.metal + 0.5), bad: P(t, B.metal + 0.2, B.metal + 0.6), fit: P(t, B.adapter - 0.1, B.adapter + 0.4) });
    C.section.set(P(t, B.s5 - 0.2, B.s5 + 0.5) * (1 - P(t, B.s6 - 0.3, B.s6))); const a = P(t, B.strong - 0.4, B.strong), b = P(t, B.hurry - 0.2, B.hurry + 0.3); C.section.redraw('s' + Math.round(a * 8) + '_' + Math.round(b * 8), a, b);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Joints', from + 0.4);
    note(env, P(t, B.s1 + 0.6, B.s1 + 1.0) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MOST LEAKS', [['start at a joint', RED, P(t, B.joint - 0.3, B.joint)]], { w: 540 });
    note(env, P(t, B.s2, B.s2 + 0.4) * (1 - P(t, B.s4 - 0.3, B.s4)), 'CPVC · uPVC', [['usually solvent cement', BRAND.orange]], { w: 560 });
    const steps = [['cut straight', B.cut], ['clean', B.clean], ['coat', B.coat], ['push in', B.push]];
    steps.forEach(([s, t0], i) => chip(env, s, C.solvent.at, P(t, t0 - 0.1, t0 + 0.2) * (1 - P(t, (steps[i + 1] ? steps[i + 1][1] : B.set) - 0.15, (steps[i + 1] ? steps[i + 1][1] : B.set))), i === 0 ? BRAND.orange : '#2F5F92', 40, 26, 90));
    note(env, P(t, B.set - 0.4, B.set) * (1 - P(t, B.s4 - 0.3, B.s4)), 'BEFORE THE WATER GOES ON', [['let it set', TEAL]], { w: 600, sub: 'how long: as the maker and your plumber say' });
    note(env, P(t, B.s4, B.s4 + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5)), 'PPR', [['usually heat fusion', BRAND.orange], ['pressed into one piece', TEAL, P(t, B.piece - 0.3, B.piece)]], { w: 580 });
    chip(env, 'heat softens pipe + fitting', C.fusion.at, P(t, B.soft - 0.2, B.soft + 0.2) * (1 - P(t, B.press - 0.2, B.press)), BRAND.orange, 80, 24);
    chip(env, 'one piece', C.fusion.joint, P(t, B.piece, B.piece + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 50, 26);
    note(env, P(t, B.hurry - 0.4, B.hurry) * (1 - P(t, B.s6 - 0.3, B.s6)), 'DONE IN A HURRY', [['it can be weak inside', RED], ["where you can't see it", INK, P(t, B.weak, B.weak + 0.4)]], { w: 580 });
    chip(env, 'extra tape + force', C.adapter.at, P(t, B.metal + 0.3, B.metal + 0.6) * (1 - P(t, B.adapter - 0.2, B.adapter)), RED, 50, 26);
    chip(env, 'not tape + force', C.adapter.at, P(t, B.tape - 0.1, B.tape + 0.3) * f, RED, 120, 22);
    chip(env, 'proper adapter fitting', C.adapter.at, P(t, B.adapter + 0.2, B.adapter + 0.5) * f, TEAL, 50, 26);
    note(env, P(t, B.s6 + 0.2, B.s6 + 0.6) * f, 'TWO TYPES MEET? PLASTIC TO METAL?', [['use a proper adapter fitting', TEAL, P(t, B.adapter - 0.3, B.adapter)]], { w: 720 });
  }
  return { from, to, keys, update, draw, words: ['leaks', 'joint', 'solvent', 'cut', 'cleaned', 'coated', 'pushed', 'set', 'fusion', 'heating', 'pressed', 'piece', 'strong', 'hurry', 'weak', 'adapter', 'tape'] };
};
