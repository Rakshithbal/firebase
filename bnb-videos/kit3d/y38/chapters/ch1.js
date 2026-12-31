// Y38 chapter 1 — Plot and setbacks (S1_1–S1_4). The house sinks away to the bare broad plot ("40 ft faces the road · 60 runs back");
// two room blocks stand one behind the other, then slide side by side along the wide front; orange setback strips peel in (front, sides, back) +
// the 3D board "set by your local authority"; card "rules may also limit: cover · total built"; the translucent "total built area" block rises with two
// dashed levels; S1_4 the buildable area glows orange with a dashed line; "one floor or two?" chips on the two levels; 3D board "the buildable area +
// total area allowed". No setback sizes, coverage, floor limits or figures anywhere.
import { W, gcard, chip, win, LABEL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { forty: w('S1_1', 'forty'), sixty: w('S1_1', 'sixty'), wide: w('S1_1', 'wide'), rooms: w('S1_1', 'rooms'), side: w('S1_1', 'side'), behind: w('S1_1', 'behind'),
    s2: tl.start('S1_2'), take: w('S1_2', 'take'), setbacks: w('S1_2', 'setbacks'), auth: w('S1_2', 'authority'), around: w('S1_2', 'around'),
    s3: tl.start('S1_3'), cover: w('S1_3', 'cover'), total: w('S1_3', 'total'),
    s4: tl.start('S1_4'), eng: w('S1_4', 'engineer'), build: w('S1_4', 'buildable'), allowed: w('S1_4', 'allowed'), one: w('S1_4', 'one'), two: w('S1_4', 'two') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 13, yaw: -0.5 })), HOLD(B.wide - 0.3, Object.assign({}, C.top, { s: 13.5, yaw: -0.35 })),
    HOLD(B.rooms + 0.6, Object.assign({}, C.front, { s: 14, fy: 20, yaw: -0.45, pitch: 0.9 })), HOLD(B.s2 - 0.2, Object.assign({}, C.front, { s: 14, fy: 20, yaw: -0.3, pitch: 0.9 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.wide, { s: 12.6, yaw: 0.35, pitch: 0.9, tx: 1150 })), HOLD(B.auth - 0.2, Object.assign({}, C.wide, { s: 12.6, yaw: 0.5, pitch: 0.9, tx: 1150 })),
    HOLD(B.auth + 1.0, P.boardCam(P.boards.authority, { yaw: 0.1 })), HOLD(B.s3 - 0.2, P.boardCam(P.boards.authority, { yaw: -0.05 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.hero, { s: 13, yaw: -0.75, pitch: 1.02, tx: 1200, fz: 5 })), HOLD(B.s4 - 0.2, Object.assign({}, C.hero, { s: 13, yaw: -0.6, pitch: 1.02, tx: 1200, fz: 5 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.top, { s: 13.5, yaw: -0.2, tx: 1180 })), HOLD(B.one - 0.6, Object.assign({}, C.top, { s: 13.5, yaw: -0.3, tx: 1180 })),
    HOLD(B.one + 0.6, Object.assign({}, C.hero, { s: 13, yaw: -0.5, pitch: 1.02, tx: 1200, fz: 5 })), HOLD(to - 2.2, Object.assign({}, C.hero, { s: 13, yaw: -0.4, pitch: 1.02, tx: 1200, fz: 5 })),
    HOLD(to - 0.6, P.boardCam(P.boards.engineer, { yaw: -0.25 })), HOLD(to + 0.3, P.boardCam(P.boards.engineer, { yaw: -0.32 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.houses.A.build(1 - pr(t, from + 0.4, B.forty));
    P.dims.front.set(pr(t, B.forty - 0.3, B.forty + 0.5) * (1 - pr(t, B.s2 + 1, B.s2 + 1.6))); P.dims.side.set(pr(t, B.sixty - 0.3, B.sixty + 0.8) * (1 - pr(t, B.s2 + 1, B.s2 + 1.6)));
    P.sideBySide.set(pr(t, B.rooms - 0.4, B.rooms + 0.2) * (1 - pr(t, B.take - 0.2, B.take + 0.4)), pr(t, B.side - 0.2, B.side + 1.0));
    const sf = 1 - 0.65 * pr(t, B.build, B.build + 0.8);
    P.strips.front.set(pr(t, B.setbacks - 0.2, B.setbacks + 0.4), sf); P.strips.left.set(pr(t, B.setbacks + 0.1, B.setbacks + 0.7), sf); P.strips.right.set(pr(t, B.setbacks + 0.3, B.setbacks + 0.9), sf); P.strips.back.set(pr(t, B.setbacks + 0.5, B.setbacks + 1.1), sf);
    P.boards.authority.set(pr(t, B.auth - 0.4, B.auth + 0.2) * (1 - pr(t, B.s3 + 0.6, B.s3 + 1.0)));
    P.allowance.set(pr(t, B.total - 0.3, B.total + 1.2), (1 - 0.65 * win(env, t, B.s4 + 0.4, B.allowed - 0.1, 0.5)) * (1 - pr(t, to - 0.9, to - 0.5)));
    P.buildable.set(pr(t, B.build - 0.2, B.build + 0.5)); P.buildLine.set(pr(t, B.build, B.build + 1.4));
    P.boards.engineer.set(pr(t, to - 1.0, to - 0.5));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    const da = win(env, t, B.forty, B.rooms) * f; chip(env, '40 ft · faces the road', [20, -1.6, -0.2], da, LABEL, 24); chip(env, '60 ft · runs back', [-1.6, 30, -0.2], da * pr(t, B.sixty, B.sixty + 0.3), LABEL, 24);
    const ra = win(env, t, B.rooms + 0.2, B.take) * f;
    gcard(env, ra, 'THE WIDE FRONT', [['rooms side by side', INK], ['not just one behind the other', BRAND.orange, pr(t, B.behind - 0.3, B.behind)]], { size: 44 });
    const sa = win(env, t, B.setbacks + 0.2, B.auth + 0.6) * f; chip(env, 'front', [20, 6, 0.6], sa, BRAND.orange); chip(env, 'side', [2, 34, 0.6], sa * pr(t, B.setbacks + 0.3, B.setbacks + 0.6), BRAND.orange);
    chip(env, 'side', [38, 34, 0.6], sa * pr(t, B.setbacks + 0.5, B.setbacks + 0.8), BRAND.orange); chip(env, 'back', [20, 56, 0.6], sa * pr(t, B.setbacks + 0.7, B.setbacks + 1.0), BRAND.orange);
    const ca = win(env, t, B.s3 + 0.2, B.s4 + 0.3) * f;
    gcard(env, ca, 'RULES MAY ALSO LIMIT', [['how much of the plot you cover', INK, pr(t, B.cover - 0.3, B.cover)], ['how much you build in total', INK, pr(t, B.total - 0.3, B.total)], ['[set by your local authority]', BRAND.orange, pr(t, B.total + 0.4, B.total + 0.8)]], { size: 40 });
    chip(env, 'total built area allowed', [20, 32, 12.5], win(env, t, B.total + 0.5, B.s4 + 0.3) * f, '#2F5F92', 24);
    const ba = win(env, t, B.build + 0.2, to - 0.6) * f; chip(env, 'buildable area', [20, 30, 1.2], ba * (1 - win(env, t, B.one - 0.4, to - 0.6)), BRAND.orange, 26);
    const la = win(env, t, B.one - 0.2, to - 0.7) * f; chip(env, 'one floor enough?', [20, 32, 6.3], la, '#2F5F92', 24); chip(env, 'or two?', [20, 32, 12.0], la * pr(t, B.two - 0.2, B.two + 0.1), '#2F5F92', 24);
    gcard(env, win(env, t, B.eng - 0.2, B.one - 0.4) * f, 'ASK YOUR ENGINEER TO MARK', [['the buildable area', BRAND.orange], ['the total area allowed', INK, pr(t, B.allowed - 0.3, B.allowed)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['forty', 'sixty', 'side', 'setbacks', 'authority', 'cover', 'total', 'buildable', 'engineer'] };
};
