// Y44 chapter 3 — Reading it (S3_1–S3_6). A magnifier slides down the SAMPLE EC rows; S3_2 the property line lights teal and ticks while the plot outline
// turns teal; S3_3 the period line ticks and the period sleeve on the rail lengthens; S3_4 an owner token walks along the rail and ends as "SELLER" on
// the latest sale; S3_5 the earlier mortgage + its release turn teal, the latest mortgage with no release pulses RED "open loan?"; S3_6 the rest of the
// rail turns teal ("the chain connects"). [VERIFY: what to check; how many years; unmatched mortgage → possible open loan — advocate]
import { W, chip, note, railAll, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { read: w('S3_1', 'read'), row: w('S3_1', 'row'), s2: tl.start('S3_2'), prop: w('S3_2', 'property'), match: w('S3_2', 'matches'), survey: w('S3_2', 'survey'), area: w('S3_2', 'area'), bound: w('S3_2', 'boundaries'),
    s3: tl.start('S3_3'), period: w('S3_3', 'period'), years: w('S3_3', 'years'), adv: w('S3_3', 'advocate'), s4: tl.start('S3_4'), names: w('S3_4', 'names'), latest: w('S3_4', 'latest'), seller: w('S3_4', 'seller'),
    s5: tl.start('S3_5'), mort: w('S3_5', 'mortgage'), match2: w('S3_5', 'matching'), rel: w('S3_5', 'release'), loan: w('S3_5', 'loan'), open: w('S3_5', 'open'),
    s6: tl.start('S3_6'), chain: w('S3_6', 'chain'), connects: w('S3_6', 'connects'), jumps: w('S3_6', 'jumps') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.ec, { s: 68, yaw: -0.3 })), HOLD(B.s2, Object.assign({}, K.ec, { s: 78, yaw: -0.1 })), HOLD(B.match + 0.1, Object.assign({}, K.ec, { s: 80, yaw: -0.05 })),
    HOLD(B.survey + 0.6, Object.assign({}, K.plot, { s: 30, yaw: -0.3, fx: 13, fy: 18, fz: 4, ty: 640 })), HOLD(B.s3 + 0.3, Object.assign({}, K.rail, { s: 45, yaw: -0.3 })),
    HOLD(B.s4 + 0.4, Object.assign({}, K.railL, { s: 59, yaw: -0.3, fx: 11, tx: 1250 })), HOLD(B.seller, Object.assign({}, K.railL, { s: 62, yaw: -0.15, fx: 14, tx: 1250 })),
    HOLD(B.s5 + 0.4, Object.assign({}, K.railR, { s: 54, yaw: -0.2, fx: 17 })), HOLD(B.open, Object.assign({}, K.railR, { s: 62, yaw: -0.05, fx: 21 })),
    HOLD(B.s6 + 0.4, Object.assign({}, K.rail, { s: 46, yaw: -0.35 })), HOLD(to + 0.5, Object.assign({}, K.rail, { s: 47, yaw: -0.2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const pk = P(t, B.match - 0.2, B.match + 0.4), perk = P(t, B.years - 0.4, B.years + 0.2);
    const rowHL = t < B.s2 ? Math.min(5, Math.floor(6 * P(t, B.row - 0.2, B.s2 - 0.1))) : -1;
    G.ec.redraw('e' + rowHL + '_' + Math.round(pk * 8) + '_' + Math.round(perk * 8), 6, rowHL, TEAL, pk, perk, 1);
    G.ec.set(1 - P(t, B.s3 + 0.6, B.s3 + 1.2));
    const mg = P(t, B.read - 0.4, B.read + 0.2) * (1 - P(t, B.period - 0.2, B.period + 0.3));
    const r = t < B.s2 ? G.ec.row(Math.max(0, rowHL)) : t < B.period ? (t < B.prop + 0.6 ? G.ec.prop() : G.ec.prop()) : G.ec.per();
    G.magnifier.set(mg, [r[0] + 0.6, r[1] + 0.5, r[2] - 0.1], 0.22);
    G.plot.set(1, P(t, B.survey - 0.3, B.survey + 0.3) * (1 - P(t, B.s3, B.s3 + 0.5)));
    const ok = P(t, B.match2 - 0.2, B.match2 + 0.3), redA = P(t, B.rel - 0.1, B.rel + 0.3), chainT = P(t, B.chain - 0.2, B.connects + 0.3);
    const st = [0, 1, 2, 3, 4, 5].map((i) => (i === 5 ? (redA > 0.5 ? 'red' : 'n') : (i === 1 || i === 2) && ok > 0.5 ? 'teal' : chainT > i / 5 ? 'teal' : 'n'));
    railAll(env, P(t, B.s3 - 0.6, B.s3 + 0.6), { t, st, pulse: 0.5 + 0.5 * Math.sin(t * 6), teal: chainT * 0.8 });
    G.period.set(P(t, B.s3 - 0.4, B.s3) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.2)), U.lerp(0.4, 0.02, U.easeOut(P(t, B.period, B.years + 0.4))), 0.98);
    // owner token walks: oldest sale → gift → latest sale, then becomes SELLER
    const wk = P(t, B.names - 0.2, B.seller - 0.2); const u = wk < 0.5 ? U.lerp(G.blockU[0], G.blockU[3], U.easeInOut(wk * 2)) : U.lerp(G.blockU[3], G.blockU[4], U.easeInOut(wk * 2 - 1));
    const isS = t >= B.seller - 0.15; G.owner.set(P(t, B.names - 0.5, B.names) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.6)), u, isS ? 'SELLER' : 'OWNER', isS ? BRAND.orange : '#2F5F92');
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Reading it', from + 0.4);
    note(env, P(t, B.read - 0.4, B.read) * (1 - P(t, B.s2 - 0.3, B.s2)), 'NOW READ IT', [['row by row', BRAND.orange]]);
    note(env, P(t, B.prop - 0.4, B.prop) * (1 - P(t, B.s3 - 0.3, B.s3)), 'PROPERTY DESCRIPTION', [['matches your plot?', '#7FE0D6', P(t, B.match - 0.4, B.match)], ['survey no. \u00B7 area \u00B7 boundaries', INK, P(t, B.survey - 0.4, B.survey)]], { kc: TEAL });
    note(env, P(t, B.period - 0.4, B.period) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THE PERIOD', [['covers enough years?', INK], ['your advocate will tell you', '#7FE0D6', P(t, B.adv - 0.4, B.adv)], ['how far back to go', '#7FE0D6', P(t, B.adv - 0.4, B.adv)]], { kc: TEAL });
    note(env, P(t, B.names - 0.4, B.names) * (1 - P(t, B.s5 - 0.3, B.s5)), 'FOLLOW THE NAMES', [['the latest entry should end', INK, P(t, B.latest - 0.4, B.latest)], ['with the seller as owner', BRAND.orange, P(t, B.seller - 0.4, B.seller)]]);
    chip(env, 'loan released', G.blocks[2].below(), P(t, B.match2 - 0.1, B.match2 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, -30, 22);
    chip(env, 'open loan?', G.blocks[5].below(), P(t, B.rel, B.rel + 0.3) * f, RED, -30, 26);
    note(env, P(t, B.mort - 0.4, B.mort) * (1 - P(t, B.s6 - 0.3, B.s6)), 'A MORTGAGE WITH NO RELEASE?', [['a loan may still be open', '#FFD2CA', P(t, B.rel - 0.2, B.rel + 0.2)]], { kc: '#FF8A7A', sub: '[confirm with an advocate]' });
    note(env, P(t, B.chain - 0.4, B.chain) * f, 'THE CHAIN OF OWNERS', [['connects, with no jumps', '#7FE0D6', P(t, B.connects - 0.4, B.connects)]], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['row', 'property', 'matches', 'period', 'advocate', 'names', 'seller', 'mortgage', 'release', 'open', 'chain'] };
};
