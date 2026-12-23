// Y06 chapter 4 — Coating, done right (S4_1…S4_4).
// S4_1: "Clean · sound · dry" checklist on the left while the terrace shows the prep already done (crack sealed, slab-to-parapet joint
// treated, pipe collar). S4_2: glide into the cut-away; the four generic layers stack in order with labels + a small "cure" clock
// between them. S4_3: the mistake — dust on the slab, the top layers peel up red ("dusty / damp / old loose coating → peels").
// S4_4: the good build settles back (teal) and an "Ask your applicator" card lists three questions + a specialist line.
// No brands, no layer counts or curing times as facts (generic labels only).
export default function (env) {
  const { U, tl, HOLD, O, ctx, INK, BRAND, TR } = env;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const t1 = tl.start('S4_1'), t2 = tl.start('S4_2'), t3 = tl.start('S4_3'), t4 = tl.start('S4_4');
  const wClean = tl.word('S4_1', 'clean'), wSound = tl.word('S4_1', 'sound'), wDry = tl.word('S4_1', 'dry'), wCracks = tl.word('S4_1', 'cracks'), wJoints = tl.word('S4_1', 'joints');
  const wOrder = tl.word('S4_2', 'order'), wCure = tl.word('S4_2', 'cure');
  const wDusty = tl.word('S4_3', 'dusty'), wDamp = tl.word('S4_3', 'damp'), wOld = tl.word('S4_3', 'old'), wPeel = tl.word('S4_3', 'peel');
  const wSystem = tl.word('S4_4', 'system'), wLayers = tl.word('S4_4', 'layers'), wWarranty = tl.word('S4_4', 'warranty');
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FA39A', YC = TR.YC ?? 17;

  // ---- camera: terrace (house right) → cut-away → close on the strata → peel view → cut-away for the questions
  const TERR = { s: 31, yaw: -0.5, pitch: 0.95, tx: 1220, ty: 600, fx: 15, fy: 23, fz: 10.9 };
  const TERR2 = Object.assign({}, TERR, { s: 33 });
  const CUT = { s: 36, yaw: -0.62, pitch: 1.2, tx: 1200, ty: 600, fx: 14, fy: 20, fz: 7 };
  const STRATA = { s: 74, yaw: -0.66, pitch: 1.16, tx: 1180, ty: 560, fx: 21, fy: YC + 1, fz: 11.1 };
  const STRATA2 = Object.assign({}, STRATA, { s: 80 });
  const PEEL = { s: 46, yaw: -0.5, pitch: 1.05, tx: 1200, ty: 600, fx: 15, fy: YC + 4, fz: 11 };
  const keys = [
    HOLD(from, TERR), HOLD(t2 - 0.6, TERR2),
    HOLD(t2 + 0.6, STRATA), HOLD(t3 - 0.4, STRATA2),
    HOLD(t3 + 0.6, PEEL), HOLD(t4 - 0.2, Object.assign({}, PEEL, { s: 49 })),
    HOLD(t4 + 1.0, CUT), HOLD(to, Object.assign({}, CUT, { s: 38 })),
  ];

  // layer build-up timing (TR.layers stagger: layer i reaches half at p = i*0.175 + 0.15)
  const L0 = t2 + 0.3, L1 = wCure + 1.2;
  const layerP = (t) => U.prog(t, L0, L1);
  const layerAt = (i) => L0 + (i * 0.175 + 0.15) * (L1 - L0);
  const LAYERS = ['Primer', 'Base coat', 'Reinforcement', 'Top coat'];

  return {
    from, to, keys,
    words: ['clean', 'sound', 'dry', 'cracks', 'joints', 'order', 'cure', 'dusty', 'damp', 'old', 'peel', 'system', 'layers', 'warranty'],
    update(t) {
      if (!inWin(t)) return;
      // prep already done: crack sealed, joint treated, collar on (they flash on "cracks" / "joints")
      TR.crack.set(1); TR.crack.open(0.35); TR.crack.seal(1); TR.pipe.collar(1);
      TR.parapetJoint.set(U.prog(t, wJoints - 0.2, wJoints + 0.8) * (1 - U.prog(t, t2 - 0.2, t2 + 0.3)));
      // cut-away opens as we glide in, and stays open
      TR.cutaway.set(U.prog(t, t2 - 0.5, t2 + 0.6));
      // layers stack in order; peel (red) for the mistake, then settle back for the questions
      const lp = t < t4 ? layerP(t) : 1; TR.layers.set(lp);
      const peel = U.prog(t, wOld - 0.2, wPeel + 0.3) * (1 - U.prog(t, t4 + 0.2, t4 + 1.2));
      TR.layers.peel(peel, 1);
      TR.dust.set(U.prog(t, wDusty - 0.15, wDusty + 0.4) * (1 - U.prog(t, t4 + 0.2, t4 + 0.9)));
    },
    draw(t) {
      if (!inWin(t)) return;
      env.chapterCard(t, 4, 'Coating, done right', from + 0.4);

      // ---- S4_1 checklist: clean · sound · dry (+ prep already done)
      { const a = U.prog(t, t1 + 0.2, t1 + 0.7) * (1 - U.prog(t, t2 - 0.3, t2 + 0.1)); if (a > 0) {
        const e = U.easeOut(U.prog(t, t1 + 0.2, t1 + 0.8)); ctx.save(); ctx.translate(-50 * (1 - e), 0); env.card(70, 300, 600, 340, a);
        O.text('BEFORE ANY COATING', 110, 348, 24, '#FFB37E', 800, 'left', a, 'Inter', 6); O.text('The surface must be', 110, 404, 52, INK, 700, 'left', a, 'Cormorant');
        [['Clean', wClean], ['Sound', wSound], ['Dry', wDry], ['Cracks + joints treated', wCracks]].forEach(([s, w0], i) => {
          const b = a * U.prog(t, w0 - 0.1, w0 + 0.25); if (b <= 0) return; const y = 462 + i * 46;
          ctx.save(); ctx.globalAlpha *= b; ctx.strokeStyle = i === 3 ? TEAL : BRAND.orange; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.roundRect(110, y - 15, 30, 30, 6); ctx.stroke();
          const k = U.prog(t, w0, w0 + 0.3); ctx.beginPath(); ctx.moveTo(116, y); ctx.lineTo(116 + 7 * Math.min(1, k * 2), y + 7 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(123 + 12 * (k - 0.5) * 2, y + 7 - 16 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
          O.text(s, 156, y + 2, 36, INK, 700, 'left', b, 'Cormorant'); env.ring([125, y], t, w0, i === 3 ? TEAL : BRAND.orange, 6, 40); });
        ctx.restore(); }
        // tags on the treated details
        const pc = env.scr(18.4, 21, 11); const ca = U.prog(t, wCracks - 0.1, wCracks + 0.3) * (1 - U.prog(t, t2 - 0.4, t2));
        if (ca > 0) { O.tag('✓ crack sealed', pc[0], pc[1] - 40, 28, '#fff', TEAL, ca, U.backOut(ca)); env.ring(pc, t, wCracks, TEAL, 14, 120); }
        const pp = env.scr(12, 27, 11.6); const pa = U.prog(t, wJoints - 0.1, wJoints + 0.3) * (1 - U.prog(t, t2 - 0.4, t2));
        if (pa > 0) O.tag('✓ joints + pipe collar', pp[0], pp[1] - 46, 28, '#fff', TEAL, pa, U.backOut(pa)); }

      // ---- S4_2 layers: labels stacked to the right of the strata, leaders to each layer at the cut face; cure clock between layers
      { const fa = U.prog(t, t2 + 0.4, t2 + 0.9) * (1 - U.prog(t, t3 - 0.3, t3 + 0.1)); if (fa > 0) {
        // left card: "In the right order"
        const e = U.easeOut(U.prog(t, t2 + 0.4, t2 + 1.0)); ctx.save(); ctx.translate(-50 * (1 - e), 0); env.card(70, 300, 600, 170, fa);
        O.text('LAYER BY LAYER', 110, 348, 24, '#FFB37E', 800, 'left', fa, 'Inter', 6); O.text('In the right order', 110, 404, 52, INK, 700, 'left', fa, 'Cormorant');
        const ca = fa * U.prog(t, wCure - 0.1, wCure + 0.3); O.text('each one allowed to cure', 112, 446, 26, '#FFB37E', 700, 'left', ca, 'Inter', 1);
        ctx.restore();
        LAYERS.forEach((name, i) => {
          const t0 = layerAt(i); const b = fa * U.prog(t, t0 - 0.1, t0 + 0.3); if (b <= 0) return;
          const anchor = env.scr(24.8 - i * 1.6, YC, 10.9 + (i + 0.5) * 0.13); const lx = 1500, ly = 330 + (3 - i) * 92;   // anchors spread along the cut edge; top coat label highest
          ctx.save(); ctx.globalAlpha *= b * 0.85; ctx.strokeStyle = i === 3 ? BRAND.orange : 'rgba(255,240,225,0.95)'; ctx.lineWidth = 2.5; ctx.setLineDash([7, 6]);
          ctx.beginPath(); ctx.moveTo(anchor[0], anchor[1]); ctx.lineTo(lx - 12, ly); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = i === 3 ? BRAND.orange : '#FFF1E2'; ctx.beginPath(); ctx.arc(anchor[0], anchor[1], 5, 0, 7); ctx.fill(); ctx.restore();
          O.tag(`${i + 1} · ${name}`, lx + 110, ly, 30, '#fff', i === 3 ? BRAND.orange : env.DEEP, b, U.backOut(b));
          // cure clock between this layer and the next
          if (i < 3) { const c0 = t0 + 0.35, c1 = layerAt(i + 1) - 0.05; const ca2 = b * U.prog(t, c0 - 0.1, c0 + 0.15) * (1 - U.prog(t, c1, c1 + 0.25));
            if (ca2 > 0) { const cx = lx + 250, cy = ly - 46, sweep = U.prog(t, c0, c1);
              ctx.save(); ctx.globalAlpha *= ca2; ctx.fillStyle = 'rgba(74,32,12,0.88)'; ctx.beginPath(); ctx.arc(cx, cy, 24, 0, 7); ctx.fill();
              ctx.strokeStyle = '#FFE3C4'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 17, 0, 7); ctx.stroke();
              ctx.fillStyle = 'rgba(239,75,6,0.85)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 15, -Math.PI / 2, -Math.PI / 2 + sweep * 6.283); ctx.closePath(); ctx.fill();
              ctx.restore(); O.text('cure', cx + 34, cy + 1, 22, INK, 800, 'left', ca2, 'Inter', 1); } }
        }); } }

      // ---- S4_3 mistake: dust + peel (red)
      { const a = U.prog(t, t3 + 0.2, t3 + 0.7) * (1 - U.prog(t, t4 - 0.3, t4 + 0.1)); if (a > 0) {
        const e = U.easeOut(U.prog(t, t3 + 0.2, t3 + 0.8)); ctx.save(); ctx.translate(-50 * (1 - e), 0); env.card(70, 300, 600, 300, a);
        O.text('THE SHORTCUT', 110, 348, 24, '#FF9C8E', 800, 'left', a, 'Inter', 6); O.text('Coating over a bad surface', 110, 404, 46, INK, 700, 'left', a, 'Cormorant');
        [['Dusty', wDusty], ['Damp', wDamp], ['Old loose coating left on', wOld]].forEach(([s, w0], i) => { const b = a * U.prog(t, w0 - 0.1, w0 + 0.25); if (b <= 0) return; const y = 462 + i * 44;
          ctx.save(); ctx.globalAlpha *= b; ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(126, y, 14, 0, 7); ctx.fill(); ctx.restore();
          O.text('✗', 126, y + 1, 20, '#fff', 800, 'center', b, 'Inter'); O.text(s, 156, y + 2, 34, INK, 700, 'left', b, 'Cormorant'); });
        ctx.restore();
        const pd = env.scr(9, YC + 2.5, 11); const da = U.prog(t, wDusty, wDusty + 0.3) * (1 - U.prog(t, wPeel - 0.4, wPeel));
        if (da > 0) O.tag('dust on the slab', pd[0], pd[1] - 50, 28, '#fff', env.DEEP, da, U.backOut(da));
        const pf = env.scr(15, YC + 2, 12.6); const fa = U.prog(t, wPeel - 0.1, wPeel + 0.3) * (1 - U.prog(t, t4 - 0.3, t4 + 0.1));
        if (fa > 0) { O.tag('✗ dusty / damp / old loose coating → peels', pf[0], pf[1] - 140, 30, '#fff', RED, fa, U.backOut(fa)); }
        env.ring(pf, t, wPeel, RED, 20, 190); } }

      // ---- S4_4 ask your applicator (good build settles back: teal)
      { const a = U.prog(t, t4 + 0.2, t4 + 0.7) * (1 - U.prog(t, to - 0.6, to)); if (a > 0) {
        const e = U.easeOut(U.prog(t, t4 + 0.2, t4 + 0.8)); ctx.save(); ctx.translate(-50 * (1 - e), 0); env.card(70, 300, 640, 360, a);
        O.text('BEFORE WORK STARTS', 110, 348, 24, '#FFB37E', 800, 'left', a, 'Inter', 6); O.text('Ask your applicator', 110, 408, 56, INK, 700, 'left', a, 'Cormorant');
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 436, 150 * e, 4); ctx.restore();
        [['Which system will you use?', wSystem], ['How many layers?', wLayers], ['Is there a written warranty?', wWarranty]].forEach(([s, q0], i) => {
          const b = a * U.prog(t, q0 - 0.15, q0 + 0.25); if (b <= 0) return; const y = 492 + i * 56;
          ctx.save(); ctx.globalAlpha *= b; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(128, y, 16, 0, 7); ctx.fill(); ctx.restore();
          O.text(String(i + 1), 128, y + 1, 21, '#fff', 800, 'center', b, 'Inter'); O.text(s, 158, y + 2, 36, INK, 700, 'left', b, 'Cormorant'); env.ring([128, y], t, q0, BRAND.orange, 6, 42); });
        O.text('[confirm with a waterproofing specialist]', 112, 638, 20, 'rgba(255,230,205,0.75)', 700, 'left', a, 'Inter', 1);
        ctx.restore();
        const pg = env.scr(15, YC + 2, 11.6); const ga = U.prog(t, t4 + 1.0, t4 + 1.4) * (1 - U.prog(t, to - 0.6, to));
        if (ga > 0) O.tag('✓ clean surface · layers in order', pg[0], pg[1] - 60, 28, '#fff', TEAL, ga, U.backOut(ga)); } }
    },
  };
}
