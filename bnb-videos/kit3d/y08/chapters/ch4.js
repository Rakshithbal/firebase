// Y08 chapter 4 — What's not included. Items the estimate leaves out drop in beside the house on their words, each with an orange
// "add separately" tag; a growing "ADD SEPARATELY" list card on the left ticks each one. Front-setback close-up for the drops, then pull back
// for "Check the calculator's notes for what's included". No numbers anywhere.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, M } = env;
  const TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k && k.s ? k.s : L.start; };
  const B = {
    plot: w('S4_2', 'plot'), fees: tl.start('S4_3'), wall: w('S4_4', 'compound'), bore: w('S4_5', 'borewell'), sump: w('S4_5', 'sump'),
    inter: tl.start('S4_6'), check: tl.start('S4_7'), notes: w('S4_7', 'notes'), sep: w('S4_7', 'separately'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  const WIDE = { s: 17, yaw: -0.55, pitch: 0.86, tx: 1200, ty: 600, fx: 15, fy: 18, fz: 9 }, WIDE2 = Object.assign({}, WIDE, { s: 17.6, yaw: -0.6 });
  // front setback, seen a little higher so the 4 ft compound wall does not hide the small items
  const FRONT = { s: 30, yaw: -0.4, pitch: 0.58, tx: 1260, ty: 600, fx: 15, fy: 3.5, fz: 1 }, FRONT2 = Object.assign({}, FRONT, { s: 31.5, yaw: -0.46 });
  const END = Object.assign({}, WIDE, { s: 16.6, yaw: -0.62 }), END2 = Object.assign({}, WIDE, { s: 17.2, yaw: -0.68 });
  const keys = [H(from + 0.8, WIDE), H(B.plot - 0.3, WIDE2), H(B.fees - 0.15, FRONT), H(B.check - 0.4, FRONT2), H(B.check + 0.9, END), H(to + 0.6, END2)];

  const ITEMS = [
    { label: 'The plot', at: B.plot, pieces: ['plotTag'] },
    { label: 'Approval fees', at: B.fees, pieces: ['fees'] },
    { label: 'Compound wall', at: B.wall, pieces: ['wall'] },
    { label: 'Borewell or sump', at: B.bore, pieces: ['borewell', 'sump'], at2: B.sump },
    { label: 'Interiors + furniture', at: B.inter, pieces: ['interiors'] },
  ];
  const dropP = (t, t0) => P(t, t0 - 0.15, t0 + 0.55);

  function update(t) {
    if (!inWin(t)) return;
    M.setArea(0.6); M.setFloors(2);
    ITEMS.forEach((it) => it.pieces.forEach((p, i) => { const t0 = i && it.at2 ? it.at2 : it.at; M[p].set(dropP(t, t0)); }));
  }

  function tick(x, y, k, color) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 8, y);
    const k1 = Math.min(1, k * 2); ctx.lineTo(x - 8 + 5 * k1, y + 5 * k1); if (k > 0.5) { const k2 = (k - 0.5) * 2; ctx.lineTo(x - 3 + 11 * k2, y + 5 - 13 * k2); } ctx.stroke(); ctx.restore(); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 4, "What's not included", from + 0.4);
    // orange "add separately" tags at each item while the close-up holds
    const tagA = (1 - P(t, B.check - 0.2, B.check + 0.3)) * f;
    ITEMS.forEach((it, i) => it.pieces.forEach((p, j) => {
      const t0 = j && it.at2 ? it.at2 : it.at; const nx = ITEMS[i + 1] ? ITEMS[i + 1].at + 0.9 : 1e9;   // each tag yields to the next item
      const a = P(t, t0 + 0.25, t0 + 0.55) * (1 - P(t, nx, nx + 0.4)) * tagA; if (a <= 0.01) return;
      const q = p === 'plotTag' ? env.scr(28.5, 1.0, 0.5) : env.scr(...M[p].pos);
      const lab = j === 0 ? it.label.toLowerCase() : p;   // the plot tag sits on the outline's front corner, which stays in frame during the glide
      O.tag(lab + ' · add separately', q[0] + 20, q[1] - 50 - j * 40, 26, '#fff', BRAND.orange, a, U.backOut(Math.min(1, a)));
      env.ring(q, t, t0 + 0.2, BRAND.orange, 10, 90);
    }));
    // growing list card (left), after the chapter card has gone
    const ca = P(t, B.plot - 0.4, B.plot) * f;
    if (ca > 0.01) {
      const n = ITEMS.filter((it) => t > it.at - 0.3).length;
      const sa0 = P(t, B.check, B.check + 0.4); env.card(70, 300, 560, 96 + 54 * n + 44 * sa0, ca);
      O.text('ESTIMATES LEAVE OUT', 110, 345, 22, SOFT, 800, 'left', ca, 'Inter', 5);
      ITEMS.forEach((it, i) => { const a = ca * P(t, it.at - 0.3, it.at + 0.1); if (a <= 0) return; const y = 395 + i * 54;
        ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(110, y - 16, 32, 32, 6); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.globalAlpha *= a; tick(126, y, P(t, it.at, it.at + 0.3), BRAND.orange); ctx.restore();
        O.text(it.label, 160, y + 2, 36, INK, 700, 'left', a, 'Cormorant'); });
      const sa = ca * P(t, B.check, B.check + 0.4);
      if (sa > 0) O.text('→ ADD THESE SEPARATELY', 112, 395 + n * 54 - 2, 20, BRAND.orange, 800, 'left', sa, 'Inter', 4);
    }
    // check the notes card (S4_7)
    const na = P(t, B.notes - 0.3, B.notes + 0.2) * f;
    if (na > 0.01) {
      env.card(70, 700, 640, 130, na);
      O.text("Check the calculator's notes", 110, 750, 44, INK, 700, 'left', na, 'Cormorant');
      O.text("FOR WHAT'S INCLUDED · ADD THE REST", 112, 796, 20, TEAL, 800, 'left', na, 'Inter', 4);
    }
  }

  return { from, to, keys, update, draw, words: ['leave', 'plot', 'approval', 'fees', 'compound', 'wall', 'borewell', 'sump', 'interiors', 'furniture', 'notes', 'included', 'separately'] };
};
