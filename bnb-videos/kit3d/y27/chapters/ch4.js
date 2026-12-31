// Y27 chapter 4 — Tracking (S4_1–S4_4). The tracker board stands up between the houses; blank rows slide in one by one under six column chips
// (want · area · budget range · source · last contact · next step — no names, no numbers) and each column pings as it is named; S4_3 a teal weekly
// sweep bar runs down the rows and the "source" column glows orange; S4_4 a small padlock settles on the board.
import { W } from './_ui.js'; import { hl } from './_hl.js'; import { stations } from './_base.js';
export default (env) => {
  const { U, tl, O, BRAND, LD, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { tracker: w('S4_1', 'tracker'), notebook: w('S4_1', 'notebook'), open: w('S4_1', 'open'), s2: tl.start('S4_2'), line: w('S4_2', 'line'), want: w('S4_2', 'want'), area: w('S4_2', 'area'), budget: w('S4_2', 'budget'),
    heard: w('S4_2', 'heard'), last: w('S4_2', 'last'), next: w('S4_2', 'next'), s3: tl.start('S4_3'), look: w('S4_3', 'look'), due: w('S4_3', 'due'), quiet: w('S4_3', 'quiet'), sources: w('S4_3', 'sources'),
    works: w('S4_3', 'works'), s4: tl.start('S4_4'), priv: w('S4_4', 'private'), need: w('S4_4', 'need') };
  const COLT = [B.want, B.area, B.budget, B.heard, B.last, B.next];
  const C = LD.cams;
  const keys = [HOLD(from + 1.0, C.trackerWide), HOLD(B.s2 - 0.3, Object.assign({}, C.trackerWide, { yaw: -0.32 })), HOLD(B.s2 + 1.0, C.tracker), HOLD(B.s3 - 0.2, Object.assign({}, C.tracker, { yaw: -0.3 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.tracker, { s: 70, yaw: -0.55 })), HOLD(B.s4 - 0.1, Object.assign({}, C.tracker, { s: 70, yaw: -0.6 })), HOLD(B.s4 + 1.1, Object.assign({}, C.trackerWide, { s: 34 })), HOLD(to + 0.6, Object.assign({}, C.trackerWide, { s: 33, yaw: -0.6 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    stations(env, { ref: 1, content: 1, cal: 1 });
    const rows = P(t, B.line - 0.3, B.line + 0.3) + 4 * P(t, B.want, B.next + 0.6);
    LD.tracker.set(P(t, B.tracker - 0.4, B.tracker + 0.4), { rows, sweep: t > B.look - 0.2 && t < B.s4 ? P(t, B.look - 0.2, B.quiet + 0.6) : -1, hiA: P(t, B.sources - 0.2, B.sources + 0.3) * (1 - P(t, B.s4 + 0.3, B.s4 + 1)), lock: P(t, B.priv - 0.4, B.priv + 0.4) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Tracking', from + 0.4);
    hl(env, 'ONE SIMPLE TRACKER', 'a notebook, a spreadsheet', P(t, B.tracker - 0.3, B.tracker) * (1 - P(t, B.s2 - 0.3, B.s2)) * f, '', 'or any tool you\u2019ll actually open');
    hl(env, 'ONE LINE PER PERSON', 'no more than you need', P(t, B.line - 0.3, B.line) * (1 - P(t, B.s3 - 0.3, B.s3)) * f);
    hl(env, 'ONCE A WEEK', 'who is due? who went quiet?', P(t, B.look - 0.3, B.look) * (1 - P(t, B.sources - 0.4, B.sources)) * f, '#9FE3D6');
    hl(env, 'WHICH SOURCES WORK?', 'spend more time there', P(t, B.sources - 0.3, B.sources) * (1 - P(t, B.s4 - 0.3, B.s4)) * f, BRAND.orange);
    hl(env, 'KEEP CLIENT DETAILS PRIVATE', 'store only what you need', P(t, B.priv - 0.3, B.priv) * f, '#9FE3D6');
    if (t > B.want - 0.1 && t < B.s3) { const i = COLT.reduce((l, t0, j) => (t > t0 - 0.1 ? j : l), -1); if (i >= 0) { const q = env.scr(...LD.tracker.col(i)); env.ring(q, t, COLT[i] - 0.1, BRAND.orange, 10, 90); const k = P(t, COLT[i] - 0.1, COLT[i] + 0.2); O.tag(['want', 'area', 'budget range', 'source', 'last contact', 'next step'][i], q[0], q[1] - 70, 26, '#fff', BRAND.orange, k * f, U.backOut(k)); } }
  }
  return { from, to, keys, update, draw, words: ['tracker', 'line', 'week', 'sources', 'private'] };
};
