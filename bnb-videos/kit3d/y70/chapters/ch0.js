// Y70 part 0 — OPENING (0 – S1_1). The plot outline draws; a big blank coin stack hovers over the empty plot ("sanctioned", "money's ready?"); on "not
// quite" it breaks into four stacks that fly into the plain vault and the door shuts. L2: the foundation and plinth rise ("as the house goes up").
// L3 "work can stop": the house stalls at plinth level in red, the vault stays shut. L4: rewind (red clears), title card "Construction Loans · Stage
// Payments" with the five promises, then "education only, not financial advice".
// [VERIFY: construction loans are usually released in parts as work progresses — bank]
import { W, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tSanc = w('L1', 'sanctioned'), tReady = w('L1', 'ready'), tNot = w('L1', 'not'), L2 = tl.start('L2'), tParts = w('L2', 'parts'), tUp = w('L2', 'up'),
    L3 = tl.start('L3'), tStop = w('L3', 'stop'), tWait = w('L3', 'wait'), L4 = tl.start('L4'), tSv = w('L4', 'sanction'), tOwn = w('L4', 'share'), tSt = w('L4', 'stages'),
    tInt = w('L4', 'interest'), tGap = w('L4', 'gaps'), tEd = w('L4', 'education'), TITLE = L4 + 0.1;
  const K = S.cams, BIG = [17, 11, 6];
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 14, yaw: -0.7 })), HOLD(tSanc - 0.2, Object.assign({}, K.hero, { s: 22, yaw: -0.5, fx: 13, fy: 20, fz: 5 })),
    HOLD(tNot + 0.2, Object.assign({}, K.hero, { s: 24, yaw: -0.38, fx: 12, fy: 22, fz: 4.5 })), HOLD(L2 + 1.6, Object.assign({}, K.railVault, { s: 30, yaw: -0.3, fx: 11, fy: 25, fz: 3.5 })),
    HOLD(tUp - 0.6, Object.assign({}, K.railVault, { s: 30, yaw: -0.22, fx: 11, fy: 25, fz: 3.5 })), HOLD(tUp + 0.6, Object.assign({}, K.house, { s: 34, yaw: -0.5 })),
    HOLD(L4 - 0.3, Object.assign({}, K.house, { s: 36, yaw: -0.38 })), HOLD(L4 + 1.3, Object.assign({}, K.wide, { s: 19, yaw: -0.5, ty: 430, fx: 14, fy: 22, fz: 4 })),
    HOLD(to + 0.4, Object.assign({}, K.wide, { s: 20, yaw: -0.66, ty: 430, fx: 14, fy: 22, fz: 4 }))];
  const tBreak = tNot + 0.1, tIn = tBreak + 1.8;
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const rew = P(t, L4 - 0.1, L4 + 0.9);
    S.house.set(Math.min(2, 2 * P(t, tParts + 0.2, tUp + 0.3)) * (1 - rew), P(t, tStop - 0.3, tStop + 0.2) * (1 - rew));
    S.vault.set(P(t, 0.4, 1.4), P(t, tBreak - 0.2, tBreak + 0.4) * (1 - P(t, tIn + 0.1, tIn + 0.8)), U.bump(t, tStop + 0.2, 0.6));
    const bigA = P(t, 0.9, 1.8) * (1 - P(t, tBreak, tBreak + 0.15));
    S.big.set(bigA, [BIG[0], BIG[1], BIG[2] + 0.3 * Math.sin(t * 1.6)], { s: 1.7, glow: U.bump(t, tSanc + 0.2, 0.6) + 0.3 * U.bump(t, tReady + 0.2, 0.5) });
    if (t >= tBreak) S.stacks.forEach((s, i) => { const u = P(t, tBreak + i * 0.18, tIn + i * 0.18); const a = [BIG[0] + (i - 1.5) * 2.2, BIG[1], BIG[2] - 1 + 0.2 * i];
      const inside = S.stackPath(i, 0); const v = U.easeInOut(u); const pt = [a[0] + (inside[0] - a[0]) * v, a[1] + (inside[1] - a[1]) * v, a[2] + (inside[2] - a[2]) * v + 2.5 * Math.sin(Math.PI * v)];
      s.set(1, pt, { s: 1 - 0.64 * v }); });
    S.rail.set({ k: P(t, L2 + 0.2, L2 + 1.6) * (1 - rew * 0.0), st: [P(t, tParts, tParts + 0.1) * (1 - P(t, L3, L3 + 0.1)) > 0.5 ? 1 : P(t, tStop - 0.3, tStop) * (1 - rew) > 0.5 ? 3 : 0, 0, 0, 0] });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, tSanc - 0.4, tSanc) * (1 - P(t, tNot - 0.2, tNot + 0.1)), 'LOAN SANCTIONED', [['so the money\u2019s ready?', INK]]);
    note(env, P(t, tNot - 0.1, tNot + 0.3) * (1 - P(t, L2 + 0.3, L2 + 0.6)), 'NOT QUITE', [['it comes in parts', BRAND.orange]]);
    note(env, P(t, L2 + 0.3, L2 + 0.7) * (1 - P(t, L3 - 0.3, L3)), 'BUILDING A HOUSE', [['released in parts', BRAND.orange], ['as the house goes up', INK, P(t, tUp - 0.5, tUp)]], { sub: 'usually \u00B7 [confirm with your bank]' });
    note(env, P(t, L3 - 0.1, L3 + 0.3) * (1 - P(t, L4 - 0.3, L4)), 'MISS THAT', [['work can stop', '#FF8A7A', P(t, tStop - 0.4, tStop)], ['while you wait', INK, P(t, tWait - 0.4, tWait)]], { kc: '#FF8A7A' });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(410, 650, 1100, 190, 1); env.slam('Construction Loans', 960, 720, 80, t, TITLE + 0.05);
      O.text('STAGE PAYMENTS', 960, 778, 22, '#FFB37E', 800, 'center', 1, 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 798, 400 * e, 5); ctx.restore();
      const ks = [['SANCTION VS DISBURSEMENT', tSv], ['YOUR SHARE', tOwn], ['STAGES', tSt], ['INTEREST', tInt], ['CASH GAPS', tGap]]; ctx.save(); ctx.font = '800 18px "Inter"'; ctx.letterSpacing = '3px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 30, tot = ws.reduce((a, b) => a + b, 0) + gap * 4; ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 822, 18, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 3); if (i < 4) O.text('\u00B7', x + ws[i] + gap / 2, 822, 22, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; }); }
    note(env, P(t, tEd - 0.3, tEd + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['education only', INK], ['not financial advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['sanctioned', 'parts', 'stop', 'sanction', 'disbursement', 'share', 'stages', 'inspections', 'interest', 'gaps', 'advice'] };
}
