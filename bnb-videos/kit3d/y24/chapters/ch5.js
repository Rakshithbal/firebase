// Y24 chapter 5 — Tips (S5_1–S5_5). Five quick beats, each a 3D move: the signboard gets a teal check before a "DEAL" card appears; a budget bar grows
// an orange "duty + fee" segment; a price tag splits ("on paper" vs "really paid"), turns red and fades; a blank receipt flies into a teal folder.
// [VERIFY: risks of under-declaring; tip wording — advocate / CA]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD, O } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { details: w('S5_1', 'details'), look: w('S5_1', 'look'), s2: tl.start('S5_2'), before: w('S5_2', 'before'), after: w('S5_2', 'after'), s3: tl.start('S5_3'), budget: w('S5_3', 'budget'),
    s4: tl.start('S5_4'), paper: w('S5_4', 'paper'), trouble: w('S5_4', 'trouble'), s5: tl.start('S5_5'), receipt: w('S5_5', 'receipt'), deed: w('S5_5', 'deed') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.sign, { s: 45, yaw: -0.2, fx: 11, fy: 24 })), HOLD(B.look, Object.assign({}, K.sign, { s: 54, yaw: -0.35, fx: 10, fy: 25 })),
    HOLD(B.s2 + 0.2, Object.assign({}, K.sign, { s: 45, yaw: -0.05, fx: 11.5, fy: 24 })), HOLD(B.s3 + 0.2, Object.assign({}, K.front, { s: 42, yaw: -0.2, fy: 10, fz: 3 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.front, { s: 44, yaw: 0.15, pitch: 1.0, fx: 15, fy: 10, fz: 5, ty: 600 })), HOLD(B.s5 - 1.3, Object.assign({}, K.front, { s: 46, yaw: 0.0, pitch: 1.0, fx: 15, fy: 10, fz: 5, ty: 600 })), HOLD(B.s5 + 0.1, Object.assign({}, K.folder, { pitch: 0.78, fz: 3, ty: 600, s: 62 })), HOLD(to + 0.5, Object.assign({}, K.folder, { s: 58, yaw: -0.3, pitch: 0.78, fz: 3, ty: 600 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const ck = P(t, B.before - 0.2, B.before + 0.4); G.sign.redraw('chk' + Math.round(ck * 10), ck);
    const det = G.cards[0]; det.paint('det', (x, cw, ch) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, cw, ch); x.fillStyle = '#2F5F92'; x.fillRect(0, 0, cw, 120);
      x.font = '800 50px Inter, Arial'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PROPERTY DETAILS', cw / 2, 62);
      ['Location', 'Survey / property no.', 'Property type'].forEach((s, i) => { const y = 210 + i * 130; x.font = '700 38px Inter, Arial'; x.fillStyle = '#2A2420'; x.textAlign = 'left'; x.fillText(s, 50, y);
        x.strokeStyle = '#A89886'; x.lineWidth = 6; x.beginPath(); x.moveTo(50, y + 50); x.lineTo(cw - 50, y + 50); x.stroke(); });
      x.font = '800 24px Inter, Arial'; x.fillStyle = 'rgba(217,58,43,0.55)'; x.textAlign = 'center'; x.fillText('SAMPLE', cw / 2, ch - 26); });
    det.set(P(t, B.details - 0.5, B.details + 0.1) * (1 - P(t, B.s2 + 0.2, B.s2 + 0.6)), [16.8, 22, 4.2], { w: 4.2, h: 4.2, rotY: -0.1, color: '#E5DCCD' });
    const deal = G.cards[1]; deal.paint('deal', (x, cw, ch) => { x.fillStyle = '#20324A'; x.fillRect(0, 0, cw, ch); x.font = '700 150px "Cormorant", Georgia'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('Deal', cw / 2, ch / 2 - 30); x.font = '800 36px Inter, Arial'; x.fillStyle = '#FFB37E'; x.fillText('NEGOTIATE', cw / 2, ch / 2 + 90); });
    deal.set(P(t, B.before + 0.4, B.before + 0.9) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.2)), [16.2, 22, 4.6], { w: 4.8, h: 4.8, rotY: -0.15, color: '#20324A' });
    G.bar.set(P(t, B.s3 - 0.3, B.s3 + 0.6) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.4)), P(t, B.budget - 0.6, B.budget + 0.3));
    const tg = G.tags[0]; tg.redraw('pp', 'PRICE', BRAND.orange); const sp = P(t, B.paper - 0.4, B.paper + 0.5), red = P(t, B.paper, B.paper + 0.5), fa = 1 - P(t, B.trouble, B.trouble + 0.9);
    tg.set(P(t, B.s4 - 0.3, B.s4 + 0.3) * (fa > 0.02 ? 1 : 0), [15, 9], 2.4, 0.15, 0.03 * Math.sin(t * 1.5)); tg.split(sp, red, Math.max(0.02, fa));
    G.folder.set(P(t, B.s5 - 0.5, B.s5 + 0.2));
    const rc = G.cards[2]; rc.paint('recp', (x, cw, ch) => G.paintReceipt(x, cw, ch, 1)); const fly = U.easeInOut ? U.easeInOut(P(t, B.receipt, B.deed + 0.3)) : P(t, B.receipt, B.deed + 0.3);
    const sl = G.folder.slot(); const a = [18.5, 6.5, 3.6];
    rc.set(P(t, B.s5 - 0.2, B.s5 + 0.3) * (1 - P(t, B.deed + 0.3, B.deed + 0.6)), [U.lerp(a[0], sl[0], fly), U.lerp(a[1], sl[1], fly), U.lerp(a[2], sl[2], fly) + 2 * Math.sin(Math.PI * fly)], { w: 2.4, h: 3, rotY: U.lerp(0.2, -0.35, fly), tilt: -0.2, scale: 1 - 0.4 * fly, color: '#E5DCCD' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Quick tips', from + 0.4);
    const n = (i, a, l1, l2, o) => note(env, a, 'TIP ' + i, [l1, l2], o);
    n(1, P(t, B.details - 0.4, B.details) * (1 - P(t, B.s2 - 0.3, B.s2)), ['get the exact property details', INK], ['look it up yourself', BRAND.orange, P(t, B.look - 0.4, B.look)]);
    n(2, P(t, B.before - 0.4, B.before) * (1 - P(t, B.s3 - 0.3, B.s3)), ['check the guidance value', INK], ['before you negotiate', BRAND.orange]);
    n(3, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), ['add stamp duty + the fee', BRAND.orange], ['to your budget early', INK]);
    chip(env, 'price', G.bar.at(0.33), P(t, B.s3 + 0.3, B.s3 + 0.7) * (1 - P(t, B.s4 - 0.3, B.s4)), '#7D7770', 10, 24);
    chip(env, 'duty + fee', G.bar.at(0.83), P(t, B.budget - 0.2, B.budget + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 10, 26);
    n(4, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), ['never show a lower price on paper', '#FFD2CA'], ['it can cause legal and tax trouble', INK, P(t, B.trouble - 0.4, B.trouble)], { kc: '#FF8A7A', sub: '[confirm with an advocate / CA]' });
    chip(env, 'on paper \u2260 really paid', G.tags[0].top, P(t, B.paper - 0.2, B.paper + 0.2) * (1 - P(t, B.trouble + 0.4, B.trouble + 0.8)), RED, 10, 26);
    n(5, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, ['keep every receipt', '#7FE0D6'], ['with your sale deed', INK], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['details', 'before', 'budget', 'never', 'paper', 'trouble', 'receipt'] };
};
