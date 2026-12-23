// Y06 chapter 1 — Find the leak. The cut-away opens: the stain sits below, and water travels inside the slab from the crack to it.
// Then the usual suspects light up one by one with a close glide each (outlets with leaves, crack, pipe gap, slab-to-parapet joint),
// a growing "USUAL SUSPECTS" list on the left; after rain, puddles form and the longest-standing one gets an orange ring.
export default function (env) {
  const { U, tl, O, BRAND, TR, HOLD } = env;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FB3C0', BLUE = '#5FA8D8';
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    open: tl.start('S1_1') + 0.2,
    travels: w('S1_2', 'travels'),
    suspects: w('S1_3', 'suspects'),
    outlets: tl.start('S1_4'),
    cracks: tl.start('S1_5'),
    pipes: w('S1_6', 'pipes'),
    joint: w('S1_7', 'joint'),
    heat: w('S1_7', 'heat'),
    rain: tl.start('S1_8'),
    longest: w('S1_8', 'longest'),
    often: tl.start('S1_9'),
  };
  // framings: house right, cards left
  const CUT = { s: 40, yaw: -0.5, pitch: 1.3, tx: 1180, ty: 600, fx: 11, fy: 24, fz: 7 };   // lower, into the room: the back-wall stain + slab section
  const ROOF = { s: 30, yaw: -0.5, pitch: 0.95, tx: 1200, ty: 580, fx: 15, fy: 23, fz: 10.9 };
  const OUT = { s: 58, yaw: -0.45, pitch: 0.92, tx: 1200, ty: 600, fx: 8, fy: 31, fz: 11 };
  const CRK = { s: 54, yaw: -0.55, pitch: 0.9, tx: 1200, ty: 600, fx: 18.4, fy: 21.5, fz: 10.9 };
  const PIPE = { s: 60, yaw: -0.4, pitch: 0.92, tx: 1200, ty: 600, fx: 12, fy: 27, fz: 11.4 };
  const JNT = { s: 46, yaw: -0.5, pitch: 0.95, tx: 1200, ty: 600, fx: 16, fy: 31, fz: 11.2 };
  const push = (k, ds) => Object.assign({}, k, { s: k.s + ds });
  const keys = [
    HOLD(from, CUT), HOLD(B.suspects - 0.8, push(CUT, 2.5)),
    HOLD(B.outlets - 0.2, OUT), HOLD(B.cracks - 0.9, push(OUT, 3)),
    HOLD(B.cracks + 0.3, CRK), HOLD(B.pipes - 0.9, push(CRK, 3)),
    HOLD(B.pipes + 0.2, PIPE), HOLD(B.joint - 0.9, push(PIPE, 3)),
    HOLD(B.joint + 0.3, JNT), HOLD(B.rain - 0.6, push(JNT, 2.5)),
    HOLD(B.rain + 0.7, ROOF), HOLD(to, push(ROOF, 2)),
  ];
  const P = U.prog;
  return {
    from, to, keys,
    update(t) {
      if (!inWin(t)) return;
      // cut-away open at the start, closes before the suspects (so the roof reads whole)
      TR.cutaway.set(P(t, from, B.open + 1.2) * (1 - P(t, B.suspects - 0.6, B.suspects + 0.6)));
      TR.stain.set(1);
      const IN0 = B.travels + 1.3, IN1 = B.suspects - 0.6;   // inside-the-room view for the stain (the slab hides it from above)
      if (t > IN0 && t < IN1) env.free = { pos: env.WL(17.3, 18.2, 3.4), look: env.WL(8.5, 28, 8.5), fov: 52 };
      TR.seep.set(t, P(t, B.open + 0.4, B.travels) * (1 - P(t, B.suspects - 0.4, B.suspects + 0.2)));
      TR.crack.set(1); TR.crack.open(0.35 + 0.3 * P(t, B.cracks, B.cracks + 0.6) * (1 - P(t, B.pipes - 0.4, B.pipes)));
      TR.outlets.block(P(t, B.outlets - 0.1, B.outlets + 0.8));
      TR.parapetJoint.set(P(t, B.joint - 0.1, B.joint + 1.6) * (1 - P(t, B.rain - 0.4, B.rain)));
      // after rain: puddles form and stay
      env.rain(P(t, B.rain - 0.3, B.rain + 0.4) * (1 - P(t, B.longest - 0.6, B.longest + 0.4)));
      TR.ponding.set(0.6 * P(t, B.rain + 0.3, B.rain + 2.2), 'puddles');
    },
    draw(t) {
      if (!inWin(t)) return;
      const { ctx } = env;
      env.chapterCard(t, 1, 'Find the leak', from + 0.4);
      const fade = 1 - P(t, to - 0.6, to);
      // water travels inside the slab (cut-away beat)
      const IN0 = B.travels + 1.3, IN1 = B.suspects - 0.6;
      const sa = P(t, B.travels - 0.1, B.travels + 0.3) * (t < IN0 ? 1 : 0);
      if (sa > 0) { const p = env.scr(13, 17, 10.4); O.tag('water travels inside the slab', p[0] - 60, p[1] - 80, 30, '#fff', BLUE, sa, U.backOut(sa)); }
      const sb = P(t, IN0, IN0 + 0.4) * (t < IN1 ? 1 : 0);
      if (sb > 0) { const q = env.scr(9.5, 32.4, 6.4); O.tag('…and shows up here', q[0], q[1] - 110, 30, '#fff', RED, sb, U.backOut(sb)); env.ring(q, t, IN0 + 0.1, RED, 14, 130); }
      // usual-suspects list
      const items = [['Blocked or too few outlets', B.outlets], ['Cracks in slab or parapet', B.cracks], ['Gaps around pipes', B.pipes], ['Slab-to-parapet joint', B.joint]];
      const ca = P(t, B.suspects - 0.3, B.suspects + 0.1) * fade;
      if (ca > 0) {
        const n = items.filter(([, t0]) => t > t0 - 0.25).length; const h = 96 + 64 * n;
        env.card(70, 300, 600, h, ca);
        O.text('USUAL SUSPECTS', 110, 345, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
        const cur = items.reduce((k, [, t0], i) => (t > t0 - 0.25 ? i : k), -1);
        items.forEach(([s, t0], i) => { const a = ca * P(t, t0 - 0.25, t0 + 0.15); if (a <= 0) return; const y = 405 + i * 64, on = i === cur && t < B.rain;
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = on ? BRAND.orange : 'rgba(255,225,200,0.35)'; ctx.beginPath(); ctx.arc(126, y, 13, 0, 7); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 18px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), 126, y + 1); ctx.restore();
          O.text(s, 156, y + 2, 38, on ? env.INK : 'rgba(255,240,228,0.8)', 700, 'left', a, 'Cormorant'); env.ring([126, y], t, t0, BRAND.orange, 6, 40); });
      }
      // one tag + ring per suspect
      const tagAt = (pt, label, t0, t1, col = BRAND.orange, dx = 40, dy = -80) => { const a = P(t, t0, t0 + 0.35) * (1 - P(t, t1 - 0.4, t1)); if (a <= 0) return;
        const p = env.scr(...pt); O.tag(label, p[0] + dx, p[1] + dy, 30, '#fff', col, a, U.backOut(a)); env.ring(p, t, t0 + 0.05, col, 10, 130); };
      tagAt([8, 32, 11], 'leaves block the outlet', B.outlets + 0.3, B.cracks - 0.2, RED);
      tagAt([18.4, 21, 10.9], 'crack · water gets in', B.cracks + 0.4, B.pipes - 0.2, RED);
      tagAt([12, 27, 11.2], 'gap around the pipe', B.pipes + 0.2, B.joint - 0.2, RED);
      tagAt([15, 32.3, 11.1], 'moves the most with heat', B.heat - 0.6, B.rain - 0.2, BRAND.orange, 0, -90);
      // pipe gap glow
      const ga = P(t, B.pipes, B.pipes + 0.3) * (1 - P(t, B.joint - 0.4, B.joint));
      if (ga > 0) { const p = env.scr(12, 27, 10.95); ctx.save(); ctx.globalAlpha *= ga * (0.55 + 0.25 * Math.sin(t * 6)); ctx.strokeStyle = RED; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.ellipse(p[0], p[1], 34, 16, 0, 0, 7); ctx.stroke(); ctx.restore(); }
      // after rain: the longest-standing puddle
      const pa = P(t, B.longest - 0.2, B.longest + 0.3) * fade;
      if (pa > 0) { const p = env.scr(17.5, 20, 10.95); O.tag('stands the longest → often where it gets in', p[0] - 20, p[1] - 90, 30, '#fff', BRAND.orange, pa, U.backOut(pa));
        env.ring(p, t, B.longest, BRAND.orange, 14, 160); env.ring(p, t, B.often, BRAND.orange, 14, 160); }
    },
    words: ['stain', 'travels', 'slab', 'suspects', 'outlets', 'cracks', 'pipes', 'joint', 'heat', 'rain', 'longest'],
  };
}
