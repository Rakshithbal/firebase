// Y06 chapter 2 — Slope and outlets. Wrong slope: puddles spread and soak in (red). Outlets clog with leaves, rain, the whole terrace becomes
// a pond (red). Clean the outlets first: leaves clear, guards fit, the pond drains with arrows to the outlets (teal). Engineer checks the slope.
export default function (env) {
  const { U, tl, O, BRAND, TR, HOLD } = env;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FB3C0', P = U.prog;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    drain: w('S2_1', 'drain'),
    slope: w('S2_2', 'slope'),
    puddles: w('S2_2', 'puddles'),
    soaks: w('S2_2', 'soaks'),
    outlets: w('S2_3', 'outlets'),
    blocked: w('S2_3', 'blocked'),
    leaves: w('S2_3', 'leaves'),
    whole: w('S2_3', 'whole'),
    pond: w('S2_3', 'pond'),
    clean: w('S2_4', 'clean'),
    guards: w('S2_4', 'guards'),
    engineer: w('S2_5', 'engineer'),
    leads: w('S2_5', 'leads'),
  };
  // framings: terrace on the right, cards on the left
  const ROOF = { s: 30, yaw: -0.5, pitch: 0.92, tx: 1180, ty: 600, fx: 15, fy: 23, fz: 10.9 };
  const OUT = { s: 58, yaw: -0.38, pitch: 0.98, tx: 1150, ty: 600, fx: 21, fy: 31, fz: 11 };      // close on the back-right outlet (22, 32.5)
  const push = (k, ds) => Object.assign({}, k, { s: k.s + ds });
  const keys = [
    HOLD(from, ROOF), HOLD(B.outlets - 0.9, push(ROOF, 2.5)),
    HOLD(B.outlets + 0.3, OUT), HOLD(B.whole - 0.5, push(OUT, 3)),
    HOLD(B.whole + 0.6, push(ROOF, 1)), HOLD(B.clean - 0.6, push(ROOF, 2.5)),
    HOLD(B.clean + 0.4, OUT), HOLD(B.guards + 1.0, push(OUT, 3)),
    HOLD(B.guards + 2.0, ROOF), HOLD(to, push(ROOF, 2)),
  ];
  // state
  const puddleLv = (t) => P(t, B.puddles - 0.6, B.soaks + 0.4) * (1 - P(t, B.whole - 0.2, B.whole + 0.6));
  const pondLv = (t) => P(t, B.whole - 0.2, B.pond + 0.6) * (1 - P(t, B.clean + 0.6, B.guards + 0.8));
  const rainA = (t) => P(t, B.blocked - 0.6, B.blocked + 0.4) * (1 - P(t, B.clean - 0.5, B.clean + 0.4));
  const blockP = (t) => P(t, B.blocked - 0.2, B.leaves + 0.4) * (1 - P(t, B.clean + 0.1, B.clean + 1.0));
  const guardP = (t) => P(t, B.guards - 0.2, B.guards + 0.6);
  const flowA = (t) => P(t, B.clean + 0.9, B.clean + 1.6) * (1 - P(t, to - 0.8, to));
  const fade = (t) => 1 - P(t, to - 0.6, to);
  const outletScr = (i) => { const [x, y] = TR.outlets.pos[i]; return env.scr(x, y, 11.4); };

  return {
    from, to, keys,
    update(t) {
      if (!inWin(t)) return;
      const pl = puddleLv(t), pd = pondLv(t);
      if (pd > 0.01) TR.ponding.set(pd, 'full'); else TR.ponding.set(pl, 'puddles');
      TR.outlets.block(blockP(t)); TR.outlets.guard(guardP(t));
      TR.drainFlow.set(t, flowA(t));
      env.rain(rainA(t));
    },
    draw(t) {
      if (!inWin(t)) return;
      const { ctx } = env;
      env.chapterCard(t, 2, 'Slope and outlets', from + 0.4);
      const f = fade(t);
      // --- left card: what goes wrong, then the fix
      const wrongA = P(t, B.slope - 0.2, B.slope + 0.3) * (1 - P(t, B.clean - 0.6, B.clean - 0.2)) * f;
      if (wrongA > 0) {
        env.card(70, 300, 600, 214, wrongA);
        O.text('WHEN A TERRACE CAN\'T DRAIN', 110, 345, 22, '#FFB37E', 800, 'left', wrongA, 'Inter', 4);
        const items = [['Wrong slope · puddles', B.slope], ['Blocked or too few outlets', B.outlets]];
        items.forEach(([s, t0], i) => { const a = wrongA * P(t, t0 - 0.1, t0 + 0.3); if (a <= 0) return; const y = 400 + i * 62;
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(128, y, 11, 0, 7); ctx.fill(); ctx.restore();
          O.text(s, 156, y + 2, 40, env.INK, 700, 'left', a, 'Cormorant'); env.ring([128, y], t, t0, RED, 6, 40); });
      }
      const fixA = P(t, B.clean - 0.2, B.clean + 0.3) * (1 - P(t, B.engineer - 0.5, B.engineer - 0.1)) * f;
      if (fixA > 0) {
        env.card(70, 300, 600, 214, fixA);
        O.text('FIRST, BEFORE ANYTHING ELSE', 110, 345, 22, '#FFB37E', 800, 'left', fixA, 'Inter', 4);
        const items = [['Clean the outlets', B.clean], ['Fit guards against leaves', B.guards]];
        items.forEach(([s, t0], i) => { const a = fixA * P(t, t0 - 0.1, t0 + 0.3); if (a <= 0) return; const y = 400 + i * 62;
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = TEAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, y - 18, 36, 36, 6); ctx.stroke();
          const k = P(t, t0, t0 + 0.3); ctx.beginPath(); ctx.moveTo(118, y); ctx.lineTo(126, y + 8 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(126 + 14 * (k - 0.5) * 2, y + 8 - 18 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
          O.text(s, 166, y + 2, 40, env.INK, 700, 'left', a, 'Cormorant'); env.ring([128, y], t, t0, TEAL, 6, 40); });
      }
      const engA = P(t, B.engineer - 0.2, B.engineer + 0.3) * f;
      if (engA > 0) {
        env.card(70, 300, 640, 190, engA);
        O.text('THEN', 110, 345, 22, '#FFB37E', 800, 'left', engA, 'Inter', 4);
        O.text('Engineer checks the slope', 110, 398, 46, env.INK, 700, 'left', engA, 'Cormorant');
        O.text('leads water to the outlets', 110, 440, 30, 'rgba(255,235,215,0.92)', 600, 'left', engA * P(t, B.leads - 0.2, B.leads + 0.3), 'Cormorant');
        O.text('[confirm with your engineer]', 110, 470, 20, 'rgba(255,225,200,0.75)', 600, 'left', engA, 'Inter');
        ctx.save(); ctx.globalAlpha *= engA; ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 414, 150 * U.easeOut(P(t, B.engineer, B.engineer + 0.5)), 4); ctx.restore();
      }
      // --- tags in the scene
      const pa = P(t, B.soaks - 0.1, B.soaks + 0.3) * (1 - P(t, B.outlets - 0.9, B.outlets - 0.4));
      if (pa > 0) { const p = env.scr(17.5, 20, 11); O.tag('water sits · soaks in', p[0] + 10, p[1] - 70, 30, '#fff', RED, pa, U.backOut(pa)); env.ring(p, t, B.soaks, RED, 10, 120); }
      const ba = P(t, B.leaves - 0.1, B.leaves + 0.3) * (1 - P(t, B.whole - 0.5, B.whole - 0.1));
      if (ba > 0) { const p = outletScr(1); O.tag('blocked with leaves', p[0] - 20, p[1] - 80, 30, '#fff', RED, ba, U.backOut(ba)); env.ring(p, t, B.leaves, RED, 10, 120); }
      const da = P(t, B.pond - 0.1, B.pond + 0.3) * (1 - P(t, B.clean - 0.6, B.clean - 0.2));
      if (da > 0) { const p = env.scr(15, 22, 11.5); O.tag('a pond in heavy rain', p[0], p[1] - 80, 32, '#fff', RED, da, U.backOut(da)); env.ring(p, t, B.pond, RED, 12, 160); }
      const ca = P(t, B.clean + 0.1, B.clean + 0.5) * (1 - P(t, B.guards - 0.4, B.guards));
      if (ca > 0) { const p = outletScr(1); O.tag('✓ outlet cleared', p[0] - 20, p[1] - 80, 30, '#fff', TEAL, ca, U.backOut(ca)); env.ring(p, t, B.clean + 0.2, TEAL, 10, 120); }
      const ga = P(t, B.guards + 0.1, B.guards + 0.5) * (1 - P(t, B.guards + 1.8, B.guards + 2.2));
      if (ga > 0) { const p = outletScr(1); O.tag('✓ guard keeps leaves out', p[0] - 20, p[1] - 80, 30, '#fff', TEAL, ga, U.backOut(ga)); env.ring(p, t, B.guards + 0.2, TEAL, 10, 120); }
      const fa = P(t, B.guards + 2.2, B.guards + 2.6) * f;
      if (fa > 0) { const p = env.scr(15, 26, 11.2); O.tag('water runs to the outlets', p[0] + 20, p[1] - 70, 30, '#fff', TEAL, fa, U.backOut(fa)); }
    },
    words: ['drain', 'slope', 'wrong', 'puddles', 'soaks', 'outlets', 'blocked', 'leaves', 'pond', 'clean', 'first', 'guards', 'engineer', 'leads'],
  };
}
