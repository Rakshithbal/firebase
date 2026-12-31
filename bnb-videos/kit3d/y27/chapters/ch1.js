// Y27 chapter 1 — Referrals (S1_1–S1_5). House A's pin glows teal (a past client), house B's (an owner); a shop kiosk and three plain cubes
// (advocate · engineer · contractor) rise at the front; S1_3 the teal pin pulses ("check in"); S1_4 an orange referral tube arcs from house A to a new
// pin; S1_5 two more arcs branch from the shop and the cubes, and a small "thank you" slab rides back along each arc.
import { W } from './_ui.js'; import { hl } from './_hl.js'; import { face } from '../../kit/leads27.js';
export default (env) => {
  const { U, tl, O, BRAND, LD, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { trust: w('S1_1', 'trust'), past: w('S1_1', 'past'), owners: w('S1_1', 'owners'), s2: tl.start('S1_2'), neigh: w('S1_2', 'neighbours'), shop: w('S1_2', 'shopkeepers'), pro: w('S1_2', 'professionals'),
    adv: w('S1_2', 'advocates'), eng: w('S1_2', 'engineers'), con: w('S1_2', 'contractors'), s3: tl.start('S1_3'), check: w('S1_3', 'check'), smooth: w('S1_3', 'smoothly'),
    s4: tl.start('S1_4'), anyone: w('S1_4', 'anyone'), help: w('S1_4', 'help'), s5: tl.start('S1_5'), touch: w('S1_5', 'touch'), useful: w('S1_5', 'useful'), thank: w('S1_5', 'thank'), sends: w('S1_5', 'sends'), deal: w('S1_5', 'deal') };
  const C = LD.cams;
  const keys = [HOLD(from + 1.0, C.houseA), HOLD(B.s2 - 0.4, Object.assign({}, C.houseA, { yaw: -0.38 })), HOLD(B.s2 + 0.9, Object.assign({}, C.referral, { s: 30, fx: 9, fy: 9, fz: 2.5, yaw: -0.38, ty: 640 })),
    HOLD(B.s3 + 0.2, Object.assign({}, C.referral, { s: 30, fx: 9, fy: 9, fz: 2.5, yaw: -0.52, ty: 640 })), HOLD(B.s3 + 1.5, Object.assign({}, C.houseA, { s: 30, fx: 13, fy: 25, fz: 8 })), HOLD(B.s4 + 0.6, Object.assign({}, C.houseA, { s: 29, fx: 14, fy: 25, fz: 8, yaw: -0.42 })),
    HOLD(B.s4 + 1.9, C.referral), HOLD(to + 0.6, Object.assign({}, C.referral, { s: 24.5, yaw: -0.6 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const chk = t > B.check && t < B.s4 ? (t - B.check) * 0.9 : -1;
    LD.pins.A.set(P(t, B.past - 0.3, B.past + 0.2), t > B.past - 0.1 ? 'teal' : 'idle', chk); 
    LD.pins.N3.set(P(t, B.neigh - 0.3, B.neigh + 0.2), 'idle');
    LD.shop.set(P(t, B.shop - 0.3, B.shop + 0.4)); LD.trio.set(P(t, B.adv - 0.3, B.con + 0.4));
    LD.arcs.A1.set(P(t, B.anyone - 0.3, B.help), P(t, B.thank, B.thank + 1.6)); LD.pins.B.set(P(t, B.help - 0.2, B.help + 0.3), 'new', t > B.help ? (t - B.help) * 0.8 : -1);
    LD.arcs.S1.set(P(t, B.touch - 0.2, B.useful + 0.2), P(t, B.thank + 0.3, B.thank + 1.9)); LD.arcs.T1.set(P(t, B.touch + 0.3, B.useful + 0.6), P(t, B.thank + 0.6, B.thank + 2.2));
    const ci = LD.cards[0]; ci.paint('checkin', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'check in', title: '' }));
    ci.set(P(t, B.check - 0.3, B.check + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.2)), [9.6, 22.5, 12.2], { w: 5.4, h: 5.4, rotY: 0.45, color: '#14524C' });
    LD.arcs.N3.set(P(t, B.touch + 0.6, B.useful + 0.9), P(t, B.thank + 0.9, B.thank + 2.5));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Referrals', from + 0.4);
    hl(env, 'PEOPLE WHO ALREADY TRUST YOU', 'past clients \u00B7 owners', P(t, B.trust - 0.3, B.trust) * (1 - P(t, B.s2 - 0.4, B.s2)) * f);
    hl(env, 'AND THE PEOPLE AROUND YOU', 'neighbours \u00B7 shopkeepers', P(t, B.neigh - 0.3, B.neigh) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, '', 'advocates \u00B7 engineers \u00B7 contractors');
    hl(env, 'A FEW WEEKS AFTER A DEAL', 'check in: did it go smoothly?', P(t, B.check - 0.4, B.check) * (1 - P(t, B.s4 - 0.4, B.s4)) * f, '#9FE3D6');
    hl(env, 'THEN ASK, SIMPLY', 'know anyone buying, selling', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f, BRAND.orange, 'or renting? I\u2019d be glad to help');
    hl(env, 'STAY IN TOUCH', 'something useful, not a sales pitch', P(t, B.touch - 0.4, B.touch) * (1 - P(t, B.thank - 0.4, B.thank)) * f);
    hl(env, 'SAY THANK YOU', 'whether or not a deal happens', P(t, B.thank - 0.3, B.thank) * f, '#9FE3D6');
    const tagAt = (s, p, t0, t1, bg = 'rgba(74,32,12,0.88)') => { const k = P(t, t0, t0 + 0.3) * (1 - P(t, t1 - 0.3, t1)) * f; if (k > 0) { const q = env.scr(...p); O.tag(s, q[0], q[1] - 34, 24, '#fff', bg, k, U.backOut(k)); } };
    tagAt('past client \u00B7 owner', LD.pins.A.at(3.4), B.past, B.s2);
    tagAt('neighbour', LD.pins.N3.at(3.2), B.neigh, B.s3); tagAt('shopkeeper', LD.shop.top, B.shop, B.s3);
    tagAt('new enquiry', LD.pins.B.at(3.4), B.help, B.s5 + 1.5, BRAND.orange);
  }
  return { from, to, keys, update, draw, words: ['trust', 'shopkeepers', 'check', 'help', 'thank'] };
};
