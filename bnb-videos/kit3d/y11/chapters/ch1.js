// Y11 chapter 1 — What NRIs can buy (S1_1–S1_6). House framed right; cards on the left.
// S1_2/S1_3: "generally can buy" list with orange ticks (flat · house · plot · shop / office). S1_4: a small farm-field patch rises beside the plot and
// dims under a grey "usually restricted" card (agricultural land · plantation land · farmhouses). S1_5: "exceptions can apply · e.g. inherited".
// S1_6: "rules can differ for foreign citizens of Indian origin" + a pulsing orange "your status?" tag. [confirm with an advocate]. No numbers.
import { tick, SOFT, GREY, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, THREE, WL, N, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { res: w('S1_2', 'residential'), flat: w('S1_2', 'flat'), house: w('S1_2', 'house'), plot: w('S1_2', 'plot'), com: w('S1_3', 'commercial'), shop: w('S1_3', 'shop'),
    s4: tl.start('S1_4'), restr: w('S1_4', 'restricted'), agri: w('S1_4', 'agricultural'), plant: w('S1_4', 'plantation'), farm: w('S1_4', 'farmhouses'),
    s5: tl.start('S1_5'), exc: w('S1_5', 'exceptions'), inh: w('S1_5', 'inherited'), s6: tl.start('S1_6'), foreign: w('S1_6', 'foreign'), status: w('S1_6', 'status') };

  // farm-field patch: soil slab + crop rows, on the tile's front-left margin area inside the plot (x 1..8, y 1..9); grey-dims when "restricted"
  const farm = new THREE.Group(); env.tileRoot.add(farm); farm.visible = false;
  const soilM = new THREE.MeshStandardMaterial({ color: '#B98A5E', roughness: 1 }), cropM = new THREE.MeshStandardMaterial({ color: '#A9B06A', roughness: 0.8 });
  const soil = new THREE.Mesh(new THREE.BoxGeometry(7, 0.3, 8), soilM); soil.position.copy(WL(4.5, 5, 0.18).sub(env.LIFT)); soil.receiveShadow = true; farm.add(soil);
  for (let r = 0; r < 5; r++) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 6.2, 4, 10), cropM); m.rotation.x = Math.PI / 2; m.position.copy(WL(1.8 + r * 1.35, 5, 0.75).sub(env.LIFT)); m.castShadow = true; farm.add(m); }   // crop rows (ridges)
  const cropC = new THREE.Color('#A9B06A'), soilC = new THREE.Color('#B98A5E'), greyC = new THREE.Color('#B3AAA2');

  const H1 = Object.assign({}, N.cams.house), H2 = Object.assign({}, N.cams.house, { s: 22, yaw: -0.62, fx: 11, fy: 13, tx: 1200 }), H3 = Object.assign({}, H1, { s: 27, yaw: -0.44 });
  const keys = [HOLD(from + 1.2, H1), HOLD(B.s4 - 0.6, Object.assign({}, H1, { s: 28, yaw: -0.46 })), HOLD(B.s4 + 0.8, H2), HOLD(B.s5 - 0.2, Object.assign({}, H2, { s: 23 })), HOLD(B.s6 + 0.8, H3), HOLD(to + 0.6, Object.assign({}, H3, { s: 28.5 }))];
  const inWin = (t) => t >= from && t < to;

  function update(t) {
    farm.visible = false; if (!inWin(t)) return;
    N.globe.set(1 - P(t, from, from + 0.8) + P(t, to - 0.8, to), t * 0.04);   // globe off-frame here: shrink it away, bring it back for chapter 2
    const k = P(t, B.restr - 1.0, B.restr - 0.2) * (1 - P(t, B.s5 + 0.5, B.s5 + 1.3)); if (k <= 0.01) return;
    farm.visible = true; farm.scale.set(1, Math.max(0.001, U.easeOut(k)), 1);
    const g = P(t, B.restr, B.restr + 0.6) * 0.85; cropM.color.copy(cropC).lerp(greyC, g); soilM.color.copy(soilC).lerp(greyC, g * 0.7);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What NRIs can buy', from + 0.4);
    // can generally buy
    const a1 = P(t, B.flat - 0.7, B.flat - 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f;
    if (a1 > 0.01) {
      env.card(70, 300, 600, 400, a1);
      O.text('IN GENERAL, NRIs CAN BUY', 110, 345, 22, SOFT, 800, 'left', a1, 'Inter', 5);
      [['Flat', B.flat], ['House', B.house], ['Plot', B.plot], ['Shop / office', B.shop]].forEach(([s, t0], i) => { const k = P(t, t0 - 0.15, t0 + 0.25) * a1; if (k <= 0) return; const y = 410 + i * 66;
        if (i === 3) O.text('COMMERCIAL', 112, y - 30, 16, GREY, 800, 'left', k * P(t, B.com - 0.2, B.com + 0.2), 'Inter', 4);
        tick(ctx, 116, y - 6, P(t, t0, t0 + 0.35) * a1); O.text(s, 170, y, 46, INK, 700, 'left', k, 'Cormorant'); });
      if (t > B.house) { const p = env.scr(15, 22, 11.5); env.ring(p, t, B.house, BRAND.orange, 14, 140); }
    }
    // usually restricted
    const a2 = P(t, B.restr - 0.4, B.restr) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.1)) * f;
    if (a2 > 0.01) {
      env.card(70, 300, 600, 330, a2);
      O.text('USUALLY RESTRICTED', 110, 345, 22, GREY, 800, 'left', a2, 'Inter', 5);
      [['Agricultural land', B.agri], ['Plantation land', B.plant], ['Farmhouses', B.farm]].forEach(([s, t0], i) => O.text(s, 112, 410 + i * 62, 46, '#E9DED3', 700, 'left', P(t, t0 - 0.15, t0 + 0.25) * a2, 'Cormorant'));
      O.text('[confirm with an advocate]', 112, 596, 20, GREY, 700, 'left', a2 * P(t, B.farm, B.farm + 0.4), 'Inter', 1);
      const k = P(t, B.restr, B.restr + 0.4) * a2; if (k > 0) { const p = env.scr(4.5, 5, 3.6); O.tag('usually restricted', p[0], p[1] - 30, 26, '#fff', '#7D7770', k, U.backOut(k)); }
    }
    // exceptions + status
    const a3 = P(t, B.s5 - 0.1, B.s5 + 0.3) * f;
    if (a3 > 0.01) {
      const l2 = P(t, B.foreign - 0.4, B.foreign);
      env.card(70, 300, 640, 210 + 150 * (l2 > 0 ? 1 : 0), a3);
      O.text('THERE CAN BE EXCEPTIONS', 110, 345, 22, SOFT, 800, 'left', a3, 'Inter', 5);
      O.text('e.g. inherited property', 112, 405, 44, INK, 700, 'left', a3 * P(t, B.inh - 0.2, B.inh + 0.3), 'Cormorant');
      O.text('Rules can differ for foreign', 112, 480, 44, INK, 700, 'left', a3 * l2, 'Cormorant');
      O.text('citizens of Indian origin', 112, 532, 44, INK, 700, 'left', a3 * l2, 'Cormorant');
      O.text('[confirm with an advocate]', 112, 600, 20, GREY, 700, 'left', a3 * l2, 'Inter', 1);
      const k = P(t, B.status - 0.2, B.status + 0.2) * f; if (k > 0) { const p = env.scr(15, 22, 13); const pulse = 1 + 0.06 * Math.sin((t - B.status) * 7) * P(t, B.status, B.status + 0.4);
        O.tag('your status?', p[0], p[1], 34, '#fff', BRAND.orange, k, U.backOut(k) * pulse); env.ring(p, t, B.status, BRAND.orange, 14, 150); }
    }
  }
  return { from, to, keys, update, draw, words: ['residential', 'commercial', 'restricted', 'inherited', 'status'] };
};
