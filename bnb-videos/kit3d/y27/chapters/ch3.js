// Y27 chapter 3 — Follow-up (S3_1–S3_5). An enquiry bubble lands on the desk ("not ready on day one"); a teal reply bubble answers it; S3_3 a red
// "call you later…" bubble greys out with no date, then the follow-up calendar rises in teal and a date cube flips to its orange NEXT STEP face;
// S3_4 a "new listing" slab slides out from that date; S3_5 a "not interested → stop" slab, the remaining cubes stay still.
import { W } from './_ui.js'; import { hl } from './_hl.js'; import { stations } from './_base.js'; import { face } from '../../kit/leads27.js';
export default (env) => {
  const { U, tl, O, BRAND, LD, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { ready: w('S3_1', 'ready'), months: w('S3_1', 'months'), s2: tl.start('S3_2'), reply: w('S3_2', 'reply'), s3: tl.start('S3_3'), ends: w('S3_3', 'ends'), next: w('S3_3', 'next'),
    visit: w('S3_3', 'visit'), call: w('S3_3', 'call', 1), date: w('S3_3', 'date'), cal: w('S3_3', 'calendar'), head: w('S3_3', 'head'), s4: tl.start('S3_4'), listing: w('S3_4', 'listing'), update: w('S3_4', 'update'),
    s5: tl.start('S3_5'), not: w('S3_5', 'not'), stop: w('S3_5', 'stop') };
  const C = LD.cams;
  const keys = [HOLD(from + 1.0, C.desk), HOLD(B.s3 - 0.4, Object.assign({}, C.desk, { s: 46, yaw: -0.3 })), HOLD(B.s3 + 0.9, C.calDesk), HOLD(B.cal - 0.4, Object.assign({}, C.calDesk, { yaw: -0.4 })),
    HOLD(B.cal + 0.9, Object.assign({}, C.cal, { s: 52, fz: 4.5 })), HOLD(B.s5 - 0.2, Object.assign({}, C.cal, { s: 50, fz: 4.5, yaw: -0.55 })), HOLD(B.s5 + 1.1, Object.assign({}, C.calDesk, { s: 36, fz: 5 })), HOLD(to + 0.6, Object.assign({}, C.calDesk, { s: 35, fz: 5, yaw: -0.65 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    stations(env, { ref: 1, content: 1 });
    const enq = LD.cards[0]; enq.paint('enq', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'enquiry', title: '' }));
    const land = U.easeInOut(P(t, B.ready - 0.6, B.ready + 0.4));
    enq.set(P(t, B.ready - 0.7, B.ready - 0.2) * (1 - P(t, B.s3 + 0.4, B.s3 + 0.9)), [13.0, 14.2, 5.4 + (1 - land) * 6], { w: 4.2, h: 4.2, rotY: 0.4, tilt: -0.2 });
    const rep = LD.cards[1]; rep.paint('rep', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'reply soon', title: '', accent: '#1FA39A' }));
    rep.set(P(t, B.reply - 0.2, B.reply + 0.3) * (1 - P(t, B.s3 + 0.4, B.s3 + 0.9)), [18.0, 13.6, 7.4], { w: 4.2, h: 4.2, rotY: 0.4, color: '#14524C' });
    const grey = P(t, B.next - 0.4, B.next + 0.2); const red = LD.cards[2];
    red.paint('later' + (grey > 0.5 ? 'g' : ''), (x, W2, H2) => face(x, W2, H2, { kicker: grey > 0.5 ? 'no date set' : 'the mistake', title: 'call you\nlater\u2026', accent: '#D93A2B' }));
    red.set(P(t, B.ends - 0.3, B.ends + 0.2) * (1 - P(t, B.date, B.date + 0.5)), [18.6, 11.4, 9.4], { w: 4.6, h: 4.6, rotY: 0.4, color: grey > 0.5 ? '#4A4F57' : '#7A2418' });
    LD.cal.set(P(t, B.next - 0.2, B.next + 0.6), [0, 0, P(t, B.cal - 0.1, B.cal + 0.5), 0, 0], 1);
    const nl = LD.cards[3]; nl.paint('nl', (x, W2, H2) => face(x, W2, H2, { kicker: 'something new', title: 'a listing\nthat fits', size: 84 }));
    const cp = LD.cal.cube(2); const sl = U.easeOut(P(t, B.listing - 0.4, B.listing + 0.4));
    nl.set(P(t, B.listing - 0.4, B.listing) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3)), [cp[0] - 2.6, cp[1] + 0.6, cp[2] + 1.2 + sl * 4.2], { w: 4.0, h: 4.0, rotY: 0.45 });
    const st = LD.cards[4]; st.paint('stop', (x, W2, H2) => face(x, W2, H2, { kicker: 'not interested?', title: 'respect it,\nand stop', accent: '#1FA39A', size: 84 }));
    st.set(P(t, B.not - 0.2, B.not + 0.3), [cp[0] + 2.4, cp[1] + 0.6, cp[2] + 5.0], { w: 4.2, h: 4.2, rotY: 0.45, color: '#14524C' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Follow-up', from + 0.4);
    hl(env, 'NOT READY ON DAY ONE', 'many decide months later', P(t, B.ready - 0.3, B.ready) * (1 - P(t, B.s2 - 0.3, B.s2)) * f);
    hl(env, 'REPLY TO EVERY ENQUIRY', 'as soon as you reasonably can', P(t, B.reply - 0.3, B.reply) * (1 - P(t, B.s3 - 0.3, B.s3)) * f, '#9FE3D6');
    hl(env, 'BEFORE ANY CALL ENDS', 'agree the next step', P(t, B.ends - 0.3, B.ends) * (1 - P(t, B.cal - 0.4, B.cal)) * f, BRAND.orange, 'a visit \u00B7 a call \u00B7 a date');
    hl(env, 'ON A CALENDAR', 'not in your head', P(t, B.cal - 0.3, B.cal) * (1 - P(t, B.s4 - 0.3, B.s4)) * f, '#9FE3D6');
    hl(env, 'WHEN YOU FOLLOW UP', 'bring something new', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)) * f, '', 'a listing that fits \u00B7 an area update');
    hl(env, 'IF THEY SAY NO', 'respect that, and stop', P(t, B.not - 0.3, B.not) * f, '#9FE3D6');
    if (t > B.cal && t < B.cal + 0.6) env.ring(env.scr(...LD.cal.cube(2)), t, B.cal + 0.1, BRAND.orange, 12, 120);
  }
  return { from, to, keys, update, draw, words: ['ready', 'reply', 'next', 'calendar', 'stop'] };
};
