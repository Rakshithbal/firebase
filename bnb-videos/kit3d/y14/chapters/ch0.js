// Y14 part 0 — OPENING (0 – ~22.6 s). The house and the generic phone rise; the screen shows one post of the house; the orange link runs phone → house;
// L2 a red "post and hope" card floats up and dims; L3 four step cards fan out over the plot (profile · posts · replies · visits); title.
import { W } from './_ui.js'; import { home, face } from './_screen.js'; import { hl } from './_hl.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, PH, O, ctx } = env; const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4, L2 = tl.start('L2'), L3 = tl.start('L3');
  const tPhones = w('L1', 'phones'), tFound = w('L1', 'found'), tHope = w('L2', 'hoping'), STEPS = [['profile', w('L3', 'profile')], ['posts', w('L3', 'helps')], ['replies', w('L3', 'reply')], ['visits', w('L3', 'visits')]];
  const TITLE = w('L3', 'visits') + 0.5, C = PH.cams;
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 14.5 })), HOLD(tPhones + 0.2, Object.assign({}, C.wide, { s: 15, yaw: -0.46 })), HOLD(tPhones + 1.5, C.phoneWide), HOLD(L3 - 0.2, Object.assign({}, C.phoneWide, { s: 30.8, pitch: 1.0, fz: 11, yaw: -0.5 })), HOLD(L3 + 1.2, Object.assign({}, C.wide, { fz: 7, ty: 560 })), HOLD(to + 0.4, Object.assign({}, C.wide, { fz: 7, ty: 470, pitch: 0.98, yaw: -0.46 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    PH.house.set(P(t, 0.2, 1.2)); PH.phone.set(P(t, tPhones - 0.6, tPhones + 0.3)); PH.phone.paint('home', home); PH.link.set(P(t, tFound - 0.4, tFound + 1.0));
    const c0 = PH.cards[0]; c0.paint('hope', (x, W2, H2) => face(x, W2, H2, { kicker: 'not a plan', title: 'post a few\nphotos + hope', accent: '#D93A2B' }));
    c0.set(P(t, tHope - 0.4, tHope) * (1 - P(t, L3 - 0.3, L3)), [14, 12, 13], { w: 7.92, h: 7.92, color: '#7A2418' });
    STEPS.forEach(([s, t0], i) => { const c = PH.cards[1 + i]; c.paint('step' + i, (x, W2, H2) => face(x, W2, H2, { kicker: 'step ' + (i + 1), title: s })); c.set(P(t, t0 - 0.2, t0 + 0.3) * (1 - P(t, TITLE - 0.2, TITLE + 0.3)), [4.5 + i * 7, 9 + (i % 2) * 1.5, 12], { w: 6.72, h: 6.72, rotY: 0.42 }); });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    hl(env, 'BUYERS SCROLL', 'a real chance to be found', P(t, tFound - 0.4, tFound) * (1 - P(t, L2 - 0.2, L2 + 0.1)), BRAND.orange);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 190, 1); env.slam('Real estate leads from Instagram', 960, 765, 68, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 240 * e, 812, 480 * e, 6); ctx.restore();
      O.text('DEALER DESK \u00B7 HONEST METHODS ONLY', 960, 842, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['phones', 'found', 'plan', 'profile', 'visits'] };
}
