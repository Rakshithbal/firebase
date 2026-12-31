// Y14 chapter 3 — Replies and follow-up (S3_1–S3_4). On the screen: a message arrives and sits "seen · no reply" in red (a red 3D card ages and greys);
// then a teal reply and three question bubbles; three 3D chips (budget · area · timing); an enquiry-list card with a teal follow-up tick; "not interested → stop".
import { W } from './_ui.js'; import { chat, face } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, O, BRAND, PH, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { kills: w('S3_1', 'kills'), slow: w('S3_1', 'slow'), s2: tl.start('S3_2'), reply: w('S3_2', 'reply'), asked: w('S3_2', 'asked'), s3: tl.start('S3_3'), budget: w('S3_3', 'budget'), area: w('S3_3', 'area'), when: w('S3_3', 'when'),
    list: w('S3_4', 'list'), follow: w('S3_4', 'follow'), not: w('S3_4', 'not'), stop: w('S3_4', 'stop') };
  const C = PH.cams;
  const keys = [HOLD(from + 1.0, C.phone), HOLD(B.s3 - 0.4, Object.assign({}, C.phone, { s: 36, yaw: -0.32 })), HOLD(B.s3 + 0.9, Object.assign({}, C.phoneWide, { s: 33.6, pitch: 1.0, fz: 11 })), HOLD(to + 0.6, Object.assign({}, C.phoneWide, { s: 35.0, pitch: 1.0, fz: 11, yaw: -0.36 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const s = t > B.budget - 0.2 ? 3 : t > B.reply ? 2 : t > B.kills - 0.5 ? 1 : 0, ig = t < B.s2 ? P(t, B.slow, B.slow + 0.4) : 0; PH.phone.paint('chat' + s + (ig > 0.5 ? 'i' : ''), (x, W2, H2) => chat(x, W2, H2, s, ig > 0.5 ? 1 : 0));
    const r = PH.cards[0]; r.paint('seen', (x, W2, H2) => face(x, W2, H2, { kicker: 'lead-killer', title: 'seen \u00B7\nno reply', accent: '#D93A2B' }));
    r.set(P(t, B.slow - 0.2, B.slow + 0.3) * (1 - P(t, B.s2 + 0.3, B.s2 + 0.9)), [16, 12, 13], { w: 7.68, h: 7.68, color: t > B.s2 ? '#4A4F57' : '#7A2418' });
    [['budget', B.budget], ['area', B.area], ['timing', B.when]].forEach(([q, t0], i) => { const c = PH.cards[1 + i]; c.paint('q' + i, (x, W2, H2) => face(x, W2, H2, { kicker: 'ask', title: q })); c.set(P(t, t0 - 0.1, t0 + 0.4) * (1 - P(t, B.list - 0.4, B.list)), [9.5 + i * 6.6, 11 + i * 1.4, 12 + (i % 2) * 1.2], { w: 6.0, h: 6.0 }); });
    const l = PH.cards[4]; l.paint('list' + (t > B.follow ? 1 : 0), (x, W2, H2) => { face(x, W2, H2, { kicker: 'enquiries', title: '' });
      for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(255,255,255,0.22)'; x.fillRect(80, 180 + i * 62, 260, 18); x.strokeStyle = 'rgba(255,255,255,0.4)'; x.lineWidth = 4; x.strokeRect(380, 168 + i * 62, 40, 40); }
      if (t > B.follow) { x.strokeStyle = '#1FA39A'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(386, 190); x.lineTo(398, 202); x.lineTo(418, 176); x.stroke(); } });
    l.set(P(t, B.list - 0.2, B.list + 0.3), [17, 12, 13.5], { w: 7.68, h: 7.68 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Replies and follow-up', from + 0.4);
    hl(env, 'THE MISTAKE', 'a slow, careless reply', P(t, B.slow - 0.4, B.slow) * (1 - P(t, B.s2 - 0.3, B.s2)) * f, '#FF8A7A');
    hl(env, 'REPLY SOON', 'answer what they actually asked', P(t, B.reply - 0.3, B.reply) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, '#9FE3D6');
    hl(env, 'THEN ASK', 'budget \u00B7 area \u00B7 timing', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.list - 0.4, B.list)) * f);
    hl(env, 'FOLLOW UP POLITELY', 'not interested? respect it, stop', P(t, B.list - 0.3, B.list) * f, '', '');
  }
  return { from, to, keys, update, draw, words: ['kills', 'slow', 'reply', 'budget', 'stop'] };
};
