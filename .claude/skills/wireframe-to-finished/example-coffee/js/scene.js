// A small object scene: South Indian filter coffee on a teak table by a window. Scale: 1 unit = 10 cm, so the hero is 1 to 3 units tall.
import { kit, MAT as M, rng } from './geo.js';
export const SCENE = {
  sun: { az: 38, el: 24, col: [8.8, 5.6, 3.0] }, exposure: 1.15, haze: .010, aperture: .030,
  room: { min: [-9, -7.5, -6], max: [9, 10, 13] }, probe: [0, 2.2, 3.2], outZ: -6.4,
  shadow: { c: [0, 1, -1], half: 5.2, dist: 18, far: 34 }, swing: { y: 0, z: 0, amp: 0 },
  grid: { y: -.42, step: 1, z: 0 }, reveal: { from: -.5, to: 4.2, secs: 1.5 }, origin: [1.5, 4, -6],
  camera: [[-.3, 8.6, 6.4, 8.0, -.1, 1.0, 0, 38, 0], [.8, 6.4, 5.0, 9.3, -.1, 1.1, 0, 39, 0], [1.9, 3.0, 3.4, 9.9, -.1, 1.25, 0, 40, 0], [3.0, .7, 2.6, 9.6, -.12, 1.32, .1, 40, 9.5], [4.6, -.6, 2.35, 9.1, -.14, 1.32, .15, 40, 9.0], [8.0, -2.1, 2.1, 8.5, -.10, 1.28, .2, 40, 8.6], [8.5, -2.2, 2.08, 8.42, -.10, 1.28, .2, 40, 8.55]] };
export function build() {
  const K = kit(), { box, lathe, soft, grid, tube, leaf, line, pane, rot, within, o0 } = K, r = rng(812), F = 2;
  const BR = { mat: M.brass, col: [.80, .55, .25] }, TK = { mat: M.teak, col: [.34, .175, .08], bev: .03 }, PL = { mat: M.plaster, col: [.70, .66, .58], ts: .3, off: [0, 0, 0] };
  for (let i = 0; i < 5; i++) box(-7, 7, -.40, 0, -4.2 + i * 1.5, -4.2 + i * 1.5 + 1.488, { ...TK, ts: .10, cls: 1 }); // table boards
  // room with one window behind
  box(-9, -3.4, -7.5, 10, -6.4, -6, PL); box(4.2, 9, -7.5, 10, -6.4, -6, PL); box(-3.4, 4.2, -7.5, -.2, -6.4, -6, PL); box(-3.4, 4.2, 8, 10, -6.4, -6, { ...PL }); box(-9.4, -9, -7.5, 10, -6, 13, { ...PL, cls: null }); box(9, 9.4, -7.5, 10, -6, 13, { ...PL, cls: null }); box(-9, 9, 10, 10.4, -6, 13, { ...PL, cls: null }); box(-9, 9, -7.9, -7.5, -6, 13, { ...PL, col: [.4, .3, .22], cls: null }); box(-9, 9, -7.5, 10, 13, 13.4, { ...PL, cls: null });
  for (const x of [-3.4, -.95, 1.5, 3.95]) box(x, x + .25, -.2, 8, -6.35, -6.1, { ...TK, g: 'y', ts: .3, cls: 1 }); for (const y of [-.2, 3.8, 7.75]) box(-3.4, 4.2, y, y + .25, -6.33, -6.12, { ...TK, ts: .3, cls: 1 }); box(-4, 4.8, -.55, -.2, -6.6, -5.3, { ...TK, ts: .2, cls: 1 });
  // filter: lower cup, upper cup, lid with a knob
  const o = { ...BR, seg: 72, cls: F, lu: 6 }; lathe(-1.05, 0, -.55, [[0, 0], [.60, 0], [.635, .02], [.64, .06], [.64, 1.00], [.655, 1.03], [.675, 1.05], [.675, 1.09], [.65, 1.11]], o); lathe(-1.05, 1.10, -.55, [[.60, 0], [.625, .03], [.63, .98], [.65, 1.01], [.69, 1.03], [.695, 1.07], [.66, 1.09]], o); lathe(-1.05, 2.18, -.55, [[.70, -.02], [.71, .02], [.68, .06], [.40, .13], [.12, .17], [.05, .20], [.05, .25], [.11, .30], [.13, .36], [.10, .42], [.0, .445]], o);
  // davara (wide saucer cup) and tumbler with coffee
  lathe(.74, 0, .85, [[0, 0], [.50, 0], [.56, .02], [.60, .10], [.63, .40], [.68, .46], [.76, .48], [.77, .50], [.74, .505], [.66, .48], [.60, .42], [.57, .12], [.50, .05], [0, .045]], o); lathe(.74, .05, .85, [[0, 0], [.32, 0], [.345, .02], [.355, .08], [.40, .82], [.44, .93], [.485, .97], [.488, .99], [.465, .99], [.425, .94], [.39, .86]], o); lathe(.74, .92, .85, [[.40, 0], [.36, .012], [.0, .014]], { mat: M.matte, col: [.42, .22, .10], seg: 48, cls: F, lv: 0 });
  for (let i = 0; i < 60; i++) { const a = r() * 6.28, R = .37 * Math.sqrt(r()), s = .010 + r() * .022; lathe(.74 + Math.cos(a) * R, .925, .85 + Math.sin(a) * R, [[s, 0], [s * .8, s * .55], [s * .3, s * .85], [0, s * .9]], { mat: M.matte, col: [.62, .40, .22], seg: 10, cls: null, noProxy: true }); }
  // beans, a bowl of them and a few loose ones
  lathe(-.80, 0, 1.25, [[0, 0], [.26, 0], [.36, .05], [.46, .20], [.48, .26], [.46, .27], [.43, .20], [.33, .09], [0, .06]], { ...o, seg: 48 }); const bean = (x, y, z, ry, rx) => within([rot('y', ry, [x, y, z]), rot('x', rx, [x, y, z])], () => { grid((u, v) => { const a = -u * 6.2832, p = v * Math.PI, c = Math.cos(a), k = Math.sin(p); return [x + .062 * k * c * (1 - .25 * Math.exp(-((c - 1) ** 2) * 60) * 0), y - .034 * Math.cos(p) * (Math.cos(p) < 0 ? 1 : .6), z + .046 * k * Math.sin(a)]; }, 14, 8, { mat: M.ceramic, col: [.075 + r() * .04, .034 + r() * .018, .016], cls: F, lu: 7, lv: 4, ps: 2, off: [x * 7, y, z * 5] }); });
  for (let i = 0; i < 70; i++) { const a = i * 2.4, R = .36 * Math.sqrt(i / 70); bean(-.80 + Math.cos(a) * R, .20 + .10 * (1 - R / .36) + r() * .03, 1.25 + Math.sin(a) * R, r() * 6, (r() - .5) * 1.1); } for (let i = 0; i < 16; i++) bean(-.35 + r() * 1.6, .034, 1.85 + r() * .7, r() * 6, 0);
  // folded cloth with stitched stars
  within(rot('y', .16, [1.5, 0, -.9]), () => { for (const [y, d] of [[0, 0], [.035, .03]]) grid((u, v) => [.55 + d + (2.3 - d * 2) * u, y + .022 + .016 * Math.sin(u * 9 + v * 3) * Math.sin(v * 7) , -.15 - (1.6 - d * 2) * v], 60, 44, { mat: M.fabric, col: [.50, .12, .06], cls: F, lu: 15, lv: 11, ps: 4 }); });
  // garden beyond the glass, only ever seen out of focus
  box(-40, 40, -9, -8.6, -60, -7, { mat: M.grass, col: [.1, .15, .04], ts: 3, cls: null }); for (let i = 0; i < 9000; i++) { const a = r() * 6.28, R = Math.sqrt(r()), c = i % 3, b = [[-4, 2, -17, 4.4], [5.5, .5, -19, 5], [0, -3, -15, 4]][c], l = .35 + r() * .4; leaf([b[0] + Math.cos(a) * R * b[3], b[1] + (r() - .5) * b[3] * 1.5, b[2] + Math.sin(a) * R * 2], [(r() - .5) * l, -l * .5 * r(), (r() - .5) * l], l * .3, [r() - .5, 1, r() - .5], o0({ mat: M.linen, col: [.10, .17 + r() * .06, .035], noProxy: i % 4 > 0 })); }
  // two soft light panels out of view, only so that the brass has something bright to mirror
  box(-8.95, -8.9, 0, 7, 2, 8, { mat: M.glow, col: [2.6, 2.1, 1.6], cls: null, noProxy: true }); box(1.5, 5.5, 1, 8, 12.9, 12.95, { mat: M.glow, col: [2.4, 1.9, 1.4], cls: null, noProxy: true });
  return { parts: K.parts, tris: K.tris, glass: K.glass, lights: [[-6, 6.5, 6, 4, 7.5, 9, 26, 19.5, 13, 0, .8]] }; // one soft fill lamp above and behind the camera
}
