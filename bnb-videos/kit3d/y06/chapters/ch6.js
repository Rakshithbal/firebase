// Y06 chapter 6 — Prevention ("Keep it fixed"). A "BEFORE EVERY MONSOON" checklist grows on the left, in sync with the voice:
// 1 clear the outlets + debris (leaves clear, guards on) → 2 pots + tank on stands (red "sits on the waterproofing" → lifted, teal)
// → 3 no drilling without sealing (2D drill icon over the terrace, red ✕) → 4 check the ceiling (cut-away, tiny damp spot circled early).
// Waterproofing layers stay on and the crack stays sealed throughout (the fixed terrace). House framed right, cards left.
export default (env) => {
  const { U, tl, O, ctx, TR, BRAND, INK } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A';
  const from = tl.start('S6_1') - 0.4, to = tl.start('S7_1') - 0.4;
  const prog = U.prog;
  const w = (id, word, fb = 0) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return fb; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const B = {
    clear: w('S6_2', 'clear'), outlets: w('S6_2', 'outlets'), leaves: w('S6_2', 'leaves'),
    pots: w('S6_3', 'pots'), directly: w('S6_3', 'directly'), stands: w('S6_3', 'stands'),
    drill: w('S6_4', 'drill'), seal: w('S6_4', 'seal'),
    ceiling: w('S6_5', 'ceiling'), early: w('S6_6', 'early'), small: w('S6_6', 'smaller'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - prog(t, to - 0.6, to);
  const H = env.HOLD;
  const TOP = { s: 30, yaw: -0.55, pitch: 0.9, tx: 1200, ty: 600, fx: 15, fy: 25, fz: 10.9 }, TOP2 = Object.assign({}, TOP, { s: 31.5, yaw: -0.6 });
  const POTS = { s: 44, yaw: -0.62, pitch: 0.92, tx: 1220, ty: 600, fx: 17, fy: 28, fz: 11 }, POTS2 = Object.assign({}, POTS, { s: 46, yaw: -0.68 });
  const CUT = { s: 34, yaw: -0.62, pitch: 1.2, tx: 1230, ty: 560, fx: 14, fy: 22, fz: 7 }, CUT2 = Object.assign({}, CUT, { s: 36, yaw: -0.66 });
  const keys = [
    H(from + 0.6, TOP), H(B.pots - 1.0, TOP2),
    H(B.pots + 0.2, POTS), H(B.drill - 0.3, POTS2),
    H(B.drill + 0.6, TOP), H(B.ceiling - 0.9, TOP2),
    H(B.ceiling + 0.4, CUT), H(to + 0.6, CUT2),
  ];
  const ITEMS = [
    ['Clear outlets + debris', 'LEAVES OUT · GUARDS ON', B.clear],
    ['Pots and tanks on stands', 'NOT ON THE WATERPROOFING', B.pots],
    ['No drilling without sealing', 'ASK HOW TO SEAL IT FIRST', B.drill],
    ['Check the ceiling below', 'CAUGHT EARLY = SMALL JOB', B.ceiling],
  ];
  function update(t) {
    if (!inWin(t)) return; const f = fo(t);
    TR.layers.set(1); TR.crack.set(1); TR.crack.seal(1); TR.outlets.set(1);
    TR.outlets.block(1 - prog(t, B.clear, B.leaves + 0.6)); TR.outlets.guard(prog(t, B.leaves + 0.2, B.leaves + 1.0));
    TR.pots.set(prog(t, B.pots - 0.6, B.pots + 0.2)); TR.pots.lift(prog(t, B.stands - 0.3, B.stands + 0.5));
    const cut = prog(t, B.ceiling - 0.6, B.ceiling + 0.4); TR.cutaway.set(cut);
    TR.stain.set(0.45 * prog(t, B.ceiling + 0.2, B.ceiling + 1.0) * f);
    if (t > B.ceiling + 0.3) env.free = { pos: env.WL(17.3, 18.2, 3.4), look: env.WL(8.5, 28, 8.5), fov: 52 };   // inside the room: the ceiling/back-wall spot is hidden from above
  }
  function tag(s, p, a, bg) { if (a <= 0.01) return; O.tag(s, p[0], p[1], 30, '#fff', bg, a, U.backOut(Math.min(1, a))); }
  function drillIcon(x, y, a) {   // simple 2D drill: body, grip, bit
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-0.5); ctx.fillStyle = '#3A2A20'; ctx.strokeStyle = '#FFF3E4'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-60, -22, 90, 44, 12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-30, 18, 30, 52, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#C9C2B8'; ctx.fillRect(30, -6, 46, 12); ctx.beginPath(); ctx.moveTo(76, -6); ctx.lineTo(92, 0); ctx.lineTo(76, 6); ctx.fill();
    ctx.restore(); }
  function cross(x, y, r, a) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke(); ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = fo(t);
    env.chapterCard(t, 6, 'Keep it fixed', from + 0.4);
    // checklist card
    const ca = prog(t, B.clear - 0.7, B.clear - 0.3) * f;
    if (ca > 0) { const n = ITEMS.filter(([, , t0]) => t > t0 - 0.3).length; const x = 70, y = 300, h = 92 + 70 * Math.max(1, n) + 34;
      env.card(x, y, 640, h, ca); O.text('BEFORE EVERY MONSOON', x + 40, y + 48, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
      ITEMS.forEach(([s, sub, t0], i) => { const a = ca * prog(t, t0 - 0.3, t0 + 0.1); if (a <= 0) return; const yy = y + 104 + i * 70;
        ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x + 40, yy - 18, 34, 34, 6); ctx.stroke();
        const k = prog(t, t0 + 0.2, t0 + 0.5); ctx.beginPath(); ctx.moveTo(x + 47, yy); ctx.lineTo(x + 47 + 8 * Math.min(1, k * 2), yy + 8 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(x + 55 + 14 * (k - 0.5) * 2, yy + 8 - 18 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
        O.text(s, x + 92, yy - 2, 38, INK, 700, 'left', a, 'Cormorant'); O.text(sub, x + 94, yy + 26, 16, '#FFB37E', 800, 'left', a, 'Inter', 3);
        env.ring([x + 57, yy], t, t0 + 0.2, BRAND.orange, 6, 40); });
      O.text('[confirm with a waterproofing specialist]', x + 40, y + h - 22, 17, 'rgba(255,230,205,0.7)', 600, 'left', ca, 'Inter'); }
    // 1 outlets
    const oa = prog(t, B.outlets, B.outlets + 0.3) * (1 - prog(t, B.pots - 0.8, B.pots - 0.4));
    TR.outlets.pos.slice(0, 2).forEach((p, i) => { const s = env.scr(p[0], p[1], 11.6); if (i === 0) tag(t > B.leaves + 0.6 ? '✓ outlets clear · guards on' : 'leaves + debris', [s[0], s[1] - 50], oa, t > B.leaves + 0.6 ? TEAL : env.DEEP); env.ring(s, t, B.outlets + i * 0.15, BRAND.orange, 10, 90); });
    // 2 pots: red on the waterproofing, then teal on stands
    const pa = prog(t, B.directly - 0.2, B.directly + 0.2) * (1 - prog(t, B.drill - 0.6, B.drill - 0.2));
    if (pa > 0) { const s = env.scr(15.5, 30.5, 13.4); const lifted = t > B.stands + 0.3; tag(lifted ? '✓ on stands · air underneath' : '✗ sits on the waterproofing', [s[0], s[1] - 60], pa, lifted ? TEAL : RED); }
    // 3 drill icon with a red cross
    const da = prog(t, B.drill - 0.1, B.drill + 0.3) * (1 - prog(t, B.ceiling - 0.8, B.ceiling - 0.4));
    if (da > 0) { const s = env.scr(15, 22, 11); drillIcon(s[0] - 40, s[1] - 70, da); cross(s[0] - 20, s[1] - 60, 70 * U.backOut(prog(t, B.drill + 0.3, B.drill + 0.7)), da * prog(t, B.drill + 0.3, B.drill + 0.5));
      tag('ask how to seal it first', [s[0], s[1] + 50], da * prog(t, B.seal - 0.3, B.seal), env.DEEP); }
    // 4 tiny ceiling spot circled early
    const sa = prog(t, B.ceiling + 0.4, B.ceiling + 0.8) * f;
    if (sa > 0) { const s = env.scr(9.5, 32.3, 6.4); ctx.save(); ctx.globalAlpha *= sa; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.arc(s[0], s[1], 58, 0, 7); ctx.stroke(); ctx.restore();
      tag(t > B.early - 0.1 ? 'caught early = small job' : 'small damp spot', [s[0] + 40, s[1] - 90], sa, t > B.early - 0.1 ? BRAND.orange : env.DEEP); env.ring(s, t, B.early, BRAND.orange, 10, 120); }
  }
  return { from, to, keys, update, draw, words: ['monsoon', 'clear', 'outlets', 'leaves', 'pots', 'directly', 'stands', 'drill', 'seal', 'ceiling', 'early', 'smaller'] };
};
