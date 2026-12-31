// Y27 part 0 — OPENING (0 – ~19.9 s). L1 the client pins around the desk flicker on (a busy month) and go dark (a quiet one); L2 the four stations rise
// around the desk (referral arc · local-content board · follow-up calendar · tracker) and the soft orange loop joins them; L3 each station pings as it is
// named; title "Real Estate Leads · The Simple System".
import { W } from './_ui.js'; import { hl } from './_hl.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, A, LD, O, ctx } = env; const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4, L2 = tl.start('L2'), L3 = tl.start('L3');
  const tBursts = w('L1', 'bursts'), tBusy = w('L1', 'busy'), tQuiet = w('L1', 'quiet'), tSystem = w('L2', 'system'), tWeek = w('L2', 'week', 1);
  const tRef = w('L3', 'referrals'), tLoc = w('L3', 'local'), tFol = w('L3', 'followup'), tTrk = w('L3', 'tracking'), tMis = w('L3', 'mistakes');
  const TITLE = tMis + 0.3, C = LD.cams;
  const keys = [HOLD(0, Object.assign({}, C.desk, { s: 32, fy: 16 })), HOLD(tQuiet + 0.4, Object.assign({}, C.desk, { s: 31, fy: 16, yaw: -0.36 })), HOLD(tSystem - 0.3, Object.assign({}, C.wide, { s: 18.2 })),
    HOLD(L3 + 0.2, Object.assign({}, C.wide, { s: 18.6, yaw: -0.42 })), HOLD(TITLE - 0.6, Object.assign({}, C.wide, { s: 18.8, yaw: -0.5, ty: 470 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 19, yaw: -0.56, ty: 460 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    // the burst: pins flicker on, hold, then go dark and away
    const on = P(t, tBursts - 0.3, tBusy + 0.4), off = P(t, tQuiet - 0.1, tQuiet + 0.8);
    const fl = t < tBusy ? Math.floor((t * 9) % 8) + 1 : 8; if (on > 0 && off < 1) A.clients.set(on * (1 - off), Math.round(fl));
    const rise = (t0) => P(t, t0 - 0.2, t0 + 0.6);
    LD.content.set(rise(tSystem - 0.2), { chans: 4 * P(t, tSystem, tSystem + 1.2) }); LD.cal.set(rise(tSystem + 0.1), [0, 0, P(t, tFol, tFol + 0.6), 0, 0]);
    LD.tracker.set(rise(tSystem + 0.4), { rows: 5 * P(t, tTrk - 0.3, tTrk + 1.2) });
    LD.pins.A.set(rise(tSystem + 0.6), t > tRef ? 'teal' : 'idle'); LD.pins.B.set(P(t, tRef + 0.4, tRef + 0.9), 'new'); LD.arcs.A1.set(P(t, tRef - 0.2, tRef + 0.8));
    LD.loop.set(P(t, tWeek - 0.6, tWeek + 1.2), 0.85);
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    hl(env, 'MANY AGENTS', 'get leads in bursts', P(t, tBursts - 0.4, tBursts) * (1 - P(t, L2 - 0.3, L2)), BRAND.orange);
    hl(env, 'THE FIX', 'a simple system, run every week', P(t, tSystem - 0.4, tSystem) * (1 - P(t, L3 - 0.2, L3 + 0.1)));
    [[tRef, LD.pins.A.at(2.4)], [tLoc, LD.content.top()], [tFol, LD.cal.top()], [tTrk, LD.tracker.top()]].forEach(([t0, p]) => { if (t > t0 && t < t0 + 0.6) env.ring(env.scr(...p), t, t0, BRAND.orange, 14, 120); });
    const lab = [['referrals', tRef, LD.pins.B.at(3.4)], ['local content', tLoc, LD.content.top()], ['follow-up', tFol, LD.cal.top()], ['tracking', tTrk, LD.tracker.top()]];
    lab.forEach(([s, t0, p]) => { const k = P(t, t0, t0 + 0.3) * (1 - P(t, TITLE - 0.3, TITLE)); if (k > 0) { const q = env.scr(...p); O.tag(s, q[0], q[1] - 36, 24, '#fff', 'rgba(74,32,12,0.88)', k, U.backOut(k)); } });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 690, 1000, 180, 1); env.slam('Real Estate Leads', 960, 765, 72, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 220 * e, 812, 440 * e, 6); ctx.restore();
      O.text('THE SIMPLE SYSTEM \u00B7 DEALER DESK', 960, 842, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['bursts', 'system', 'referrals', 'tracking', 'mistakes'] };
}
