// Y09 chapter 6 — Buying and checking on site. No brands, no numbers, no money amounts.
// Lane camera: the delivery truck arrives (S6_2) with a generic BILL card (type · grade, SAMPLE) → yard: the bag's printed type + grade is matched
// against the engineer's spec card (teal tick) BEFORE unloading (S6_3) → date + condition tag on an unloaded bag (S6_4) → batches arrive in waves,
// the stack grows in steps, vs a red "months of stock" pile crossed out (S6_5) → the site register opens and a Day 1/2/3 "in · used" table fills
// with tally marks (S6_6) → "tracks quality · tracks money" (S6_7). A growing habit list sits on the left with "[confirm with your engineer]".
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, C } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S6_1') - 0.4, to = tl.start('S7_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const B = {
    s1: tl.start('S6_1'),
    s2: tl.start('S6_2'), supplier: w('S6_2', 'supplier'), bill: w('S6_2', 'bill'), type: w('S6_2', 'type'), grade: w('S6_2', 'grade'),
    s3: tl.start('S6_3'), match: w('S6_3', 'match'), specified: w('S6_3', 'specified'), unloaded: w('S6_3', 'unloaded'),
    s4: tl.start('S6_4'), date: w('S6_4', 'date'), condition: w('S6_4', 'condition'),
    s5: tl.start('S6_5'), batches: w('S6_5', 'batches'), stocking: w('S6_5', 'stocking'), months: w('S6_5', 'months'),
    s6: tl.start('S6_6'), register: w('S6_6', 'register'), came: w('S6_6', 'came'), used: w('S6_6', 'used'),
    s7: tl.start('S6_7'), quality: w('S6_7', 'quality'), money: w('S6_7', 'money'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;

  // ---- camera: lane (truck) → yard (bags) → wide (waves + pile) → register
  const LANE = { s: 24, yaw: -0.42, pitch: 0.9, tx: 1180, ty: 600, fx: 11, fy: -5, fz: -0.5 }, LANE2 = Object.assign({}, LANE, { s: 25.5, yaw: -0.46 });
  const YARD = { s: 52, yaw: -0.42, pitch: 1.0, tx: 1220, ty: 600, fx: 6.5, fy: 1.8, fz: 1.0 }, YARD2 = Object.assign({}, YARD, { s: 55, yaw: -0.46 });
  const WIDE = { s: 26, yaw: -0.48, pitch: 0.92, tx: 1200, ty: 610, fx: 10, fy: -1.5, fz: 0.5 }, WIDE2 = Object.assign({}, WIDE, { s: 27.5, yaw: -0.52 });
  const REG = { s: 58, yaw: -0.55, pitch: 1.0, tx: 1260, ty: 600, fx: 20.5, fy: 3.4, fz: 1.8 }, REG2 = Object.assign({}, REG, { s: 61, yaw: -0.6 });
  const keys = [H(from + 1.0, LANE), H(B.s3 - 0.9, LANE2), H(B.s3 + 0.3, YARD), H(B.s5 - 0.8, YARD2), H(B.s5 + 0.3, WIDE), H(B.s6 - 0.8, WIDE2), H(B.s6 + 0.3, REG), H(to + 0.6, REG2)];

  // ---- batches in waves (S6_5): 3 short truck runs, the stack grows one step per run
  const W0 = B.batches - 0.2, WD = Math.max(1.4, (B.stocking - 0.4 - W0) / 3);
  const wavePhase = (t) => { const k = Math.floor((t - W0) / WD); const ph = (t - W0) / WD - k; return { k, ph }; };

  function update(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    // truck arrives on S6_2, unloads after the match check (S6_3 "unloaded"), stays parked through S6_4
    const arrive = P(t, B.s2 - 0.2, B.s2 + 1.8);
    let truckP = arrive, unload = P(t, B.unloaded - 0.1, B.unloaded + 1.4);
    // pallet + neat stack in the yard (grows in waves during S6_5)
    let n = 4;
    if (t >= W0 && t < W0 + 3 * WD) { const { k, ph } = wavePhase(t); truckP = P(ph, 0, 0.55) * (1 - P(ph, 0.85, 1)); unload = 0; n = 4 + 4 * k + Math.round(4 * P(ph, 0.5, 0.8)); }
    else if (t >= W0 + 3 * WD) { truckP = 0; unload = 0; n = 16; }
    C.truck.set(truckP); C.truck.unload(unload);
    C.pallet.set(P(t, from, from + 0.6)); C.stack.set(P(t, from, from + 0.6), n);
    // red "months of stock" pile, crossed out (S6_5 "stocking … months")
    C.tooHigh.set(P(t, B.stocking - 0.2, B.stocking + 0.4) * (1 - P(t, B.s6 - 0.6, B.s6)));
    // register table opens (S6_6)
    C.register.set(P(t, B.register - 0.4, B.register + 0.6) * f);
    env.mono && 0;   // (no extra recolouring needed)
  }

  // ---- 2D helpers
  function tick(x, y, k, color = TEAL, s = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 9 * s, y);
    const k1 = Math.min(1, k * 2); ctx.lineTo(x - 9 * s + 6 * s * k1, y + 6 * s * k1); if (k > 0.5) { const k2 = (k - 0.5) * 2; ctx.lineTo(x - 3 * s + 13 * s * k2, y + 6 * s - 15 * s * k2); } ctx.stroke(); ctx.restore(); }
  function cross(x, y, r, k, a = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.lineCap = 'round'; const e = U.easeOut(Math.min(1, k * 2));
    ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * e, y - r + 2 * r * e); ctx.stroke();
    if (k > 0.5) { const e2 = U.easeOut((k - 0.5) * 2); ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * e2, y - r + 2 * r * e2); ctx.stroke(); } ctx.restore(); }
  function stamp(s, x, y, a, rot = -0.14, col = RED) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.font = '800 22px Inter'; const tw = ctx.measureText(s).width; ctx.strokeRect(-tw / 2 - 10, -17, tw + 20, 34); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 1); ctx.restore(); }
  function tag(s, p, a, bg, dy = -60) { if (a <= 0.01) return; O.tag(s, p[0], p[1] + dy, 28, '#fff', bg, a, U.backOut(Math.min(1, a))); }

  // habit list (left)
  const HABITS = [
    ['Reliable supplier + a bill', 'TYPE AND GRADE ON IT', B.supplier],
    ['Bags match the spec', 'CHECK BEFORE UNLOADING', B.match],
    ['Date + condition', 'EVERY LOT', B.date],
    ['Order in batches', 'NOT MONTHS AHEAD', B.batches],
    ['Keep a register', 'BAGS IN · BAGS USED', B.register],
  ];
  const LX = 70, LY = 300, LW = 560;

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 6, 'Buying and checking', from + 0.4);

    // ---- habit list
    const la = P(t, B.s1 + 0.6, B.s1 + 1.1) * f;
    if (la > 0) {
      const shown = HABITS.filter(([, , t0]) => t > t0 - 0.3).length;
      const hgt = 96 + Math.max(1, shown) * 62 + 34;
      env.card(LX, LY, LW, hgt, la);
      O.text('WHEN CEMENT ARRIVES', LX + 40, LY + 44, 22, SOFT, 800, 'left', la, 'Inter', 5);
      HABITS.forEach(([s, sub, t0], i) => {
        const a = la * P(t, t0 - 0.3, t0 + 0.1); if (a <= 0) return; const y = LY + 96 + i * 62;
        const cur = i === shown - 1 && t < (HABITS[i + 1] ? HABITS[i + 1][2] - 0.3 : to);
        ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = cur ? BRAND.orange : TEAL; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(LX + 40, y - 18, 32, 32, 7); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.globalAlpha *= a; tick(LX + 57, y - 1, P(t, t0, t0 + 0.35), cur ? BRAND.orange : TEAL, 0.8); ctx.restore();
        O.text(s, LX + 90, y - 2, 36, INK, 700, 'left', a, 'Cormorant');
        O.text(sub, LX + 92, y + 24, 15, cur ? SOFT : 'rgba(255,230,205,0.6)', 800, 'left', a, 'Inter', 3);
        env.ring([LX + 57, y - 1], t, t0, BRAND.orange, 6, 44);
      });
      O.text('[confirm with your engineer]', LX + 40, LY + hgt - 20, 15, 'rgba(255,230,205,0.7)', 700, 'left', la * P(t, B.match, B.match + 0.4), 'Inter');
    }

    // ---- secondary slot (one card at a time) below the list
    const SX = LX, SY = 720, SW = LW, SH = 150;
    // S6_2: generic bill
    const ba = P(t, B.bill - 0.1, B.bill + 0.35) * (1 - P(t, B.match - 0.5, B.match - 0.1)) * f;
    if (ba > 0) {
      env.card(SX, SY, SW, SH, ba);
      O.text('BILL', SX + 40, SY + 40, 22, SOFT, 800, 'left', ba, 'Inter', 6);
      O.text('Type', SX + 40, SY + 84, 30, 'rgba(255,230,205,0.75)', 700, 'left', ba * P(t, B.type - 0.1, B.type + 0.3), 'Cormorant');
      O.text('PPC', SX + 170, SY + 84, 30, INK, 700, 'left', ba * P(t, B.type - 0.1, B.type + 0.3), 'Inter');
      O.text('Grade', SX + 40, SY + 122, 30, 'rgba(255,230,205,0.75)', 700, 'left', ba * P(t, B.grade - 0.1, B.grade + 0.3), 'Cormorant');
      O.text('——', SX + 170, SY + 122, 30, INK, 700, 'left', ba * P(t, B.grade - 0.1, B.grade + 0.3), 'Inter');
      stamp('SAMPLE', SX + SW - 110, SY + 70, ba);
    }
    // S6_3: spec vs bag, match tick, then unload
    const ma = P(t, B.match - 0.3, B.match + 0.15) * (1 - P(t, B.date - 0.5, B.date - 0.1)) * f;
    if (ma > 0) {
      env.card(SX, SY, SW, SH, ma);
      O.text('SPEC', SX + 40, SY + 44, 20, SOFT, 800, 'left', ma, 'Inter', 5); O.text('BAG', SX + 300, SY + 44, 20, SOFT, 800, 'left', ma, 'Inter', 5);
      O.text('PPC · GRADE ——', SX + 40, SY + 90, 26, INK, 800, 'left', ma, 'Inter');
      O.text('PPC · GRADE ——', SX + 300, SY + 90, 26, INK, 800, 'left', ma * P(t, B.match, B.match + 0.3), 'Inter');
      const mk = P(t, B.specified - 0.1, B.specified + 0.4);
      ctx.save(); ctx.globalAlpha *= ma; tick(SX + 270, SY + 88, mk, TEAL, 1.2); ctx.restore();
      O.text('✓ match — then unload', SX + 40, SY + 128, 22, TEAL, 800, 'left', ma * mk, 'Inter', 2);
    }
    // bag tag in the scene: type + grade on the printed label (S6_3) → date + condition (S6_4)
    const up = C.truck.unloadPos[1];
    const q = env.scr(up[0], up[1], up[2] + 0.4);
    const t1a = P(t, B.unloaded + 0.6, B.unloaded + 1.0) * (1 - P(t, B.date - 0.3, B.date)) * f;
    tag('printed type + grade ✓', q, t1a, TEAL, -70);
    const da = P(t, B.date - 0.1, B.date + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f;
    tag(t > B.condition - 0.1 ? 'date ✓ · no tears or damp ✓' : 'printed date ✓', q, da, t > B.condition - 0.1 ? TEAL : env.DEEP, -70);
    env.ring(q, t, B.date, BRAND.orange, 10, 110); env.ring(q, t, B.condition, TEAL, 10, 110);

    // S6_5: waves card + red "months of stock" crossed
    const wa = P(t, B.batches - 0.1, B.batches + 0.3) * (1 - P(t, B.s6 - 0.5, B.s6 - 0.1)) * f;
    if (wa > 0) {
      env.card(SX, SY, SW, SH, wa);
      O.text('ORDER IN BATCHES', SX + 40, SY + 44, 20, SOFT, 800, 'left', wa, 'Inter', 5);
      const done = t >= W0 ? Math.min(3, Math.floor((t - W0) / WD) + 1) : 0;
      for (let i = 0; i < 3; i++) { const on = i < done; ctx.save(); ctx.globalAlpha *= wa; ctx.fillStyle = on ? TEAL : 'rgba(255,230,205,0.16)'; ctx.beginPath(); ctx.roundRect(SX + 40 + i * 120, SY + 72, 100, 26, 13); ctx.fill(); ctx.restore();
        O.text('batch ' + (i + 1), SX + 90 + i * 120, SY + 86, 16, on ? '#fff' : 'rgba(255,230,205,0.6)', 800, 'center', wa, 'Inter'); }
      const ra = P(t, B.stocking - 0.1, B.stocking + 0.3);
      O.text('✗ months of stock', SX + 40, SY + 128, 22, RED, 800, 'left', wa * ra, 'Inter', 2);
    }
    const pa = P(t, B.stocking, B.stocking + 0.4) * (1 - P(t, B.s6 - 0.6, B.s6)) * f;
    if (pa > 0) { const pp = env.scr(...C.tooHigh.pos); tag('months of stock · absorbs damp', pp, pa, RED, -80); cross(pp[0], pp[1] + 40, 46, P(t, B.months - 0.1, B.months + 0.5), pa); }

    // S6_6–S6_7: register table
    const ra2 = P(t, B.register - 0.1, B.register + 0.35) * f;
    if (ra2 > 0) {
      env.card(SX, SY - 20, SW, SH + 40, ra2);
      O.text('SITE REGISTER', SX + 40, SY + 22, 20, SOFT, 800, 'left', ra2, 'Inter', 5);
      const cx = [SX + 40, SX + 230, SX + 400];
      O.text('Day', cx[0], SY + 58, 18, 'rgba(255,230,205,0.7)', 800, 'left', ra2, 'Inter', 3); O.text('In', cx[1], SY + 58, 18, 'rgba(255,230,205,0.7)', 800, 'left', ra2, 'Inter', 3); O.text('Used', cx[2], SY + 58, 18, 'rgba(255,230,205,0.7)', 800, 'left', ra2, 'Inter', 3);
      const rows = [[B.came - 0.2, 5, 2], [B.used - 0.3, 0, 3], [B.used + 0.6, 4, 3]];
      rows.forEach(([t0, nin, nused], i) => {
        const a = ra2 * P(t, t0, t0 + 0.4); if (a <= 0) return; const y = SY + 92 + i * 30;
        O.text('Day ' + (i + 1), cx[0], y, 22, INK, 700, 'left', a, 'Cormorant');
        const marks = (x, n, k, col) => { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
          for (let j = 0; j < Math.round(n * k); j++) { const xx = x + j * 11 + (j >= 4 ? 8 : 0); if (j === 4) { ctx.beginPath(); ctx.moveTo(x - 4, y + 6); ctx.lineTo(x + 40, y - 8); ctx.stroke(); continue; } ctx.beginPath(); ctx.moveTo(xx, y - 9); ctx.lineTo(xx, y + 7); ctx.stroke(); } ctx.restore(); };
        const k = P(t, t0, t0 + 0.6); marks(cx[1], nin, k, TEAL); marks(cx[2], nused, k, BRAND.orange);
      });
    }
    // S6_7 tag on the register book
    const qa = P(t, B.quality - 0.1, B.quality + 0.3) * f;
    if (qa > 0) { const rp = env.scr(...C.register.pos); tag(t > B.money - 0.1 ? 'tracks quality · tracks money' : 'tracks quality', rp, qa, BRAND.orange, -80); env.ring(rp, t, B.quality, BRAND.orange, 10, 120); env.ring(rp, t, B.money, BRAND.orange, 10, 120); }
  }

  return { from, to, keys, update, draw, words: ['habits', 'supplier', 'bill', 'type', 'grade', 'match', 'specified', 'unloaded', 'date', 'condition', 'batches', 'stocking', 'months', 'register', 'used', 'quality', 'money'] };
};
