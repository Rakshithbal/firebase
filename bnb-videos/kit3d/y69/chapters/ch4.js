// Y69 chapter 4 — Name and boundary mismatches (S4_1–S4_5). S4_1 the TO chip of card 3 ("Owner E") and the FROM chip of card 4 ("Ownr E.") sit out of
// line and glow red ("red flag 2 · a name mismatch"); S4_2 a teal "explained on paper" card bridges them and the link turns teal; S4_3–S4_4 the plot
// sketch on the seller's deed grows a red strip and a translucent red strip spreads beside the real pegs; a LAND RECORD card slides in to compare;
// S4_5 "why?" on the strip, the survey marker's blank plate splits in two (red "why?") and a teal "change paper" card links the halves.
// [VERIFY: name and boundary mismatches as red flags; how name differences are explained; papers for a survey number change or sub-division — advocate / revenue department]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { name: w('S4_1', 'name'), spelling: w('S4_1', 'spelling'), initial: w('S4_1', 'initial'), marriage: w('S4_1', 'marriage'), s2: tl.start('S4_2'), innocent: w('S4_2', 'innocent'), explained: w('S4_2', 'explained'),
    s3: tl.start('S4_3'), boundary: w('S4_3', 'boundary'), s4: tl.start('S4_4'), area: w('S4_4', 'area'), survey: w('S4_4', 'survey'), neighbours: w('S4_4', 'neighbours'), record: w('S4_4', 'record'), ground: w('S4_4', 'ground'),
    s5: tl.start('S4_5'), grew: w('S4_5', 'grew'), why: w('S4_5', 'why'), changed: w('S4_5', 'changed'), it: w('S4_5', 'it') };
  const K = G.cams, A = 3, Bd = 4, S = 5;
  const mid = () => { const a = G.SLOT(A), b = G.SLOT(Bd); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  const m = mid();
  const keys = [HOLD(from + 0.6, Object.assign({}, K.gap, { s: 40, fx: m[0], fy: m[1], fz: 3.8, yaw: -0.55 })), HOLD(B.spelling - 0.3, Object.assign({}, K.gap, { s: 88, fx: m[0], fy: m[1], fz: 4.0, yaw: -0.42 })),
    HOLD(B.s2 + 0.3, Object.assign({}, K.gap, { s: 50, fx: m[0], fy: m[1], fz: 4.6, yaw: -0.5 })), HOLD(B.boundary - 0.2, Object.assign({}, K.seller, { s: 58, fx: 8.6, fy: 17.6, fz: 3.2, yaw: -0.42 })),
    HOLD(B.area - 0.1, Object.assign({}, K.plot, { s: 30, fx: 12, fy: 11, fz: 2, yaw: -0.5 })), HOLD(B.grew, Object.assign({}, K.plot, { s: 36, fx: 14.5, fy: 8.5, fz: 1.5, yaw: -0.4 })),
    HOLD(B.changed - 0.6, Object.assign({}, K.marker, { s: 70, fx: 3.4, fy: 5, fz: 2.8 })), HOLD(to + 0.4, Object.assign({}, K.marker, { s: 64, fx: 3.8, fy: 5.5, fz: 2.8, yaw: -0.55 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const mm = P(t, B.name - 0.2, B.name + 0.3), fix = P(t, B.explained - 0.2, B.explained + 0.4);
    G.deeds[A].set(1, { toHL: mm > 0.5 ? (fix > 0.5 ? 1 : 2) : 0 });
    G.deeds[Bd].set(1, { fromHL: mm > 0.5 ? (fix > 0.5 ? 1 : 2) : 0, from: mm > 0 ? 'Ownr E.' : undefined, fromOff: 34 * U.easeOut(mm) * (1 - fix) });
    G.segs[A].set(1, mm > 0.05 ? (fix > 0 ? 1 : 2) : 1, fix > 0 ? fix : 0.35 * mm);
    const c = G.wide[0]; c.paint('expl', (x, cw, ch) => G.paint.msg(x, cw, ch, 'explained', 'on paper', TEAL)); c.set(fix * (1 - P(t, B.s3, B.s3 + 0.5)), [m[0] + 0.6, m[1] - 1.6, 7.0], { w: 3.6, tilt: -0.1 });
    const big = P(t, B.boundary - 0.2, B.boundary + 0.6);
    G.deeds[S].set(1, { big }, { glow: 0.8 * big * (1 - P(t, B.s4 + 1.0, B.s4 + 1.6)), glowCol: RED });
    G.extra.set(P(t, B.area - 0.2, B.area + 0.8), 0.5 + 0.5 * Math.sin(t * 6));
    const lr = G.cards[1]; lr.paint('lr', (x, cw, ch) => G.paint.doc(x, cw, ch, 'LAND RECORD', '#2F7F6E', 0)); lr.set(P(t, B.record - 0.5, B.record) * (1 - P(t, B.s5 + 0.5, B.s5 + 1.0)), [19.8, 13.8, 4.6], { w: 2.6, tilt: -0.1 });
    const sp = P(t, B.changed - 0.4, B.changed + 0.3); G.marker.set(1, sp * (1 - 0.7 * P(t, B.it - 0.1, B.it + 0.5)));
    const cp = G.wide[1]; cp.paint('chg', (x, cw, ch) => G.paint.msg(x, cw, ch, 'change paper', '', TEAL)); const mk = G.marker.top(); cp.set(P(t, B.it - 0.3, B.it + 0.3) * (1 - P(t, to - 0.5, to)), [mk[0] + 0.2, mk[1] - 0.4, mk[2] + 1.6], { w: 3.0, tilt: -0.12 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Name and boundary mismatches', from + 0.4);
    note(env, P(t, B.name - 0.5, B.name) * (1 - P(t, B.s2 - 0.3, B.s2)), 'RED FLAG 2', [['a name mismatch', RED, P(t, B.name - 0.3, B.name + 0.1)], ['spelling \u00B7 initial \u00B7 changed name', INK, P(t, B.spelling - 0.3, B.spelling)]], { kc: '#FF9C8C', w: 660 });
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'SMALL DIFFERENCES', [['can be innocent', INK, P(t, B.innocent - 0.4, B.innocent)], ['but explained on paper', '#7FE0D6', P(t, B.explained - 0.4, B.explained)]], { kc: TEAL });
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'RED FLAG 3', [['a boundary mismatch', RED, P(t, B.boundary - 0.4, B.boundary)]], { kc: '#FF9C8C' });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'AREA \u00B7 SURVEY NUMBER \u00B7 NEIGHBOURS', [['deed to deed, land record', INK, P(t, B.area - 0.2, B.area + 0.3)], ['and the plot on the ground', '#FFB37E', P(t, B.ground - 0.4, B.ground)]], { w: 680 });
    chip(env, 'on paper, bigger', G.extra.at(), P(t, B.area + 0.6, B.area + 0.9) * (1 - P(t, B.grew - 0.3, B.grew)), RED, 30, 22);
    chip(env, 'why?', G.extra.at(), P(t, B.why - 0.1, B.why + 0.2) * (1 - P(t, B.changed - 0.8, B.changed - 0.4)), RED, 30, 28);
    chip(env, 'why?', G.marker.plate(), P(t, B.changed - 0.1, B.changed + 0.2) * (1 - P(t, B.it - 0.2, B.it + 0.2)), RED, 60, 28);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.2) * f, 'ASK WHY', [['plot grew between deeds?', INK, P(t, B.grew - 0.4, B.grew)], ['survey number changed?', INK, P(t, B.changed - 0.4, B.changed)], ['ask for the paper', '#7FE0D6', P(t, B.it - 0.4, B.it)]], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['name', 'mismatch', 'spelling', 'initial', 'explained', 'boundary', 'area', 'survey', 'neighbours', 'grew', 'why', 'changed'] };
};
