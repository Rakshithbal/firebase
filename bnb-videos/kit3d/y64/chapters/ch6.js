// Y64 chapter 6 — Close (S6_1–S6_2). The two heaps settle on the tile beside the three job boards (tags teal), with a checklist board in the middle
// whose five rows tick on the VO: where it comes from · grain shape · a jar check · the sand for each job · every load. Slow orbit, then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, ctx, BRAND, INK, HOLD, S } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tReal = w('S6_1', 'real'), tClean = w('S6_1', 'clean'), tJob = w('S6_1', 'job'), s2 = tl.start('S6_2'), tLoad = w('S6_2', 'load'), tEng = w('S6_2', 'engineer'), tWhere = w('S6_2', 'where');
  const BX = [6.5, 15, 23.5], BY = 27;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.summary, { s: 26, yaw: -0.6 })), HOLD(tReal, Object.assign({}, K.summary, { s: 46, fy: 13, fz: 3.8, yaw: -0.3 })),
    HOLD(s2 + 0.2, Object.assign({}, K.summary, { s: 48, fy: 13, fz: 3.8, yaw: -0.12 })), HOLD(to + 0.5, Object.assign({}, K.summary, { s: 28, fy: 18, yaw: 0.05 }))];
  return { from, to, keys, words: ['real', 'clean', 'job', 'load', 'engineer'],
    update(t) { if (t < from) return;
      S.heaps(P(t, from, from + 0.8), [4.6, 13.5], [25.4, 13.5]);
      S.jobBoards.forEach((b, i) => { b.set(P(t, from + 0.2 + i * 0.2, from + 0.9 + i * 0.2), BX[i], BY); b.redraw('j10ok', 1, 'ok'); });
      const n = [from + 1.2, tReal, tClean, tJob, tLoad].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0);
      S.checklist.set(P(t, from + 0.5, from + 1.3), 15, 12); S.checklist.redraw('c' + Math.round(n * 10), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      note(env, P(t, tReal - 0.5, tReal - 0.1) * (1 - P(t, s2 - 0.4, s2)), 'THE REAL QUESTION', [['is this load clean?', INK, P(t, tClean - 0.4, tClean)], ['is it right for this job?', BRAND.orange, P(t, tJob - 0.4, tJob)]], { w: 580 });
      note(env, P(t, s2 - 0.3, s2 + 0.1), 'CHECK EVERY LOAD', [['ask your engineer', TEAL, P(t, tEng - 0.4, tEng)], ['which sand goes where', INK, P(t, tWhere - 0.4, tWhere)]], { w: 560 });
      ctx.restore(); } };
}
