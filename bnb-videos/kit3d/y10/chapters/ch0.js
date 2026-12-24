// Y10 part 0 — OPENING (0 – ~23.7 s). An empty plot; orange pegs pop and the string line runs; on "A-khata and B-khata" the two SAMPLE documents rise.
// L2: "paperwork" → three cautious impact chips on their words (home loan · plan approval · selling later).
// L3: "what each generally means · questions to ask before you pay"; title "Khata A vs B" with a SAMPLE DOCUMENTS · GENERAL INFORMATION line.
// No numbers, no real documents.
export default function (env) {
  const { U, tl, BRAND, HOLD, K, O, ctx, DEEP, INK } = env;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const tPlot = w('L1', 'plot'), tA = w('L1', 'akhata'), tB = w('L1', 'bkhata');
  const tPaper = w('L2', 'paperwork');
  const CHIPS = [['home loan', w('L2', 'loan')], ['plan approval', w('L2', 'approved')], ['selling later', w('L2', 'sell')]];
  const tMeans = w('L3', 'means'), tAsk = w('L3', 'questions');
  const TITLE = w('L3', 'pay') - 0.25;   // title lands on "before you pay" so it holds ~2 s before chapter 1

  const C = K.cams;
  const P0 = Object.assign({}, C.plot, { s: C.plot.s * 0.92, yaw: C.plot.yaw - 0.08 });
  const P1 = Object.assign({}, C.plot, { yaw: C.plot.yaw + 0.02 });
  const D0 = Object.assign({}, C.docs, { ty: 600 }), D1 = Object.assign({}, C.docs, { s: C.docs.s * 1.06, yaw: C.docs.yaw + 0.06, ty: 600 });
  const T0 = Object.assign({}, C.docs, { s: C.docs.s * 0.82, yaw: C.docs.yaw - 0.04, pitch: 1.05, ty: 470 });
  const T1 = Object.assign({}, T0, { s: T0.s * 0.96, yaw: T0.yaw + 0.05 });
  const keys = [HOLD(0, P0), HOLD(tA - 0.6, P1), HOLD(tB + 1.4, D0), HOLD(L3 - 0.3, D1), HOLD(L3 + 1.2, T0), HOLD(to + 0.4, T1)];

  function update(t) {
    if (t < from || t >= to + 0.05) return;
    K.plot.set(U.prog(t, 0.2, tPlot + 0.6));
    K.pegs.set(U.prog(t, tPlot - 0.2, tA - 0.4));
    K.docs.A.set(U.prog(t, tA - 0.1, tA + 0.8));
    K.docs.B.set(U.prog(t, tB - 0.1, tB + 0.8));
  }

  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    // L1: the two words, as tags over each document as it rises
    const fade = 1 - U.prog(t, L3 + 0.6, L3 + 1.0);
    [['A-KHATA', tA, 9.5], ['B-KHATA', tB, 20.5]].forEach(([s, t0, x], i) => {
      const a = U.prog(t, t0 + 0.3, t0 + 0.6) * fade; if (a <= 0) return;
      const p = env.scr(x, 22, 9.4); O.tag(s, p[0], p[1] - 20, 30, '#fff', i === 0 ? BRAND.orange : DEEP, a, U.backOut(a));
      env.ring([p[0], p[1] - 20], t, t0 + 0.3, BRAND.orange, 10, 90); });
    // L2: "they sound like paperwork…" then three impact chips (cautious: "can affect")
    const pa = U.prog(t, tPaper - 0.15, tPaper + 0.25) * (1 - U.prog(t, L3 - 0.2, L3 + 0.2));
    if (pa > 0) {
      env.card(70, 250, 560, 330, pa);
      O.text('SOUNDS LIKE PAPERWORK', 110, 300, 22, '#FFB37E', 800, 'left', pa, 'Inter', 5);
      O.text('but it can affect', 110, 352, 44, INK, 700, 'left', pa, 'Cormorant');
      CHIPS.forEach(([s, t0], i) => { const k = U.prog(t, t0 - 0.1, t0 + 0.2) * pa; if (k <= 0) return;
        O.tag(s, 110 + 14 * s.length + 20, 420 + i * 52, 28, '#fff', i === 0 ? BRAND.orange : '#A8532C', k, U.backOut(k)); });
    }
    // L3: what this video covers
    const ma = U.prog(t, L3 - 0.1, L3 + 0.3) * (1 - U.prog(t, TITLE - 0.2, TITLE + 0.2));
    if (ma > 0) {
      env.card(70, 250, 620, 200, ma);
      O.text('IN THIS VIDEO', 110, 298, 22, '#9FE3D6', 800, 'left', ma, 'Inter', 6);
      O.text('what each generally means', 110, 350, 40, INK, 700, 'left', ma, 'Cormorant');
      const qa = U.prog(t, tAsk - 0.1, tAsk + 0.25) * ma;
      O.text('questions to ask before you pay', 110, 404, 40, '#FFB37E', 700, 'left', qa, 'Cormorant');
    }
    // title
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, to - 0.3, to + 0.1));
    if (ta > 0) {
      ctx.save(); ctx.globalAlpha *= ta; env.card(560, 640, 800, 200, 1);
      env.slam('Khata A vs B', 960, 735, 96, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 220 * e, 790, 440 * e, 7); ctx.restore();
      O.text('SAMPLE DOCUMENTS \u00B7 GENERAL INFORMATION', 960, 820, 20, '#FFE3CC', 800, 'center', ta * U.prog(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5);
    }
  }
  return { from, to, keys, update, draw, words: ['plot', 'A-khata', 'B-khata', 'paperwork', 'loan', 'approved', 'sell', 'means', 'questions'] };
}
