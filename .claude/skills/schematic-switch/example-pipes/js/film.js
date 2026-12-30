// Bathroom wall: what is behind the tiles. Cold water in, through the heater, hot and cold to the taps, waste down to the floor trap.
import * as THREE from 'three'; import { createWorld } from './world.js'; import { runSwitch, gridCells } from './switch.js'; import { buildReal, buildPlan } from './scene.js';
const F = await (await fetch('timing.json')).json(), world = createWorld(THREE, { w: F.w, h: F.h });
world.hood.visible = false; // indoors: no street outside
runSwitch({ F, world, real: buildReal(world), plan: buildPlan(F.beats), look: { az: 33, el: 33, sunI: 6.2 }, time: 0.35, exposure: 1.02, aperture: 0.05, sunSize: 1.5,
  reveal: { kind: 'sweep', centre: [0, 4.6], dir: [0.18, -0.98], plane: 0, cells: gridCells(2, 1, [-4.5, 4.5, 0, 9.5], 1.5) },
  path: [[-0.4, 3.0, 3.5, 7.4, 1.1, 3.3, 0, 38], [1.0, 1.9, 4.2, 11.0, 0.5, 4.0, 0, 38], [2.2, 0.5, 4.7, 16.4, 0.25, 4.45, 0, 38], [3.2, -0.2, 4.8, 17.4, 0.2, 4.5, 0, 38], [4.7, -1.4, 5.0, 16.6, 0.15, 4.6, 0, 38], [6.0, -2.4, 4.7, 17.2, 0.15, 4.3, 0, 38], [7.0, -2.7, 4.6, 17.8, 0.15, 4.2, 0, 38], [8.0, -2.4, 4.5, 17.2, 0.1, 4.2, 0, 38], [9.4, -1.5, 4.3, 14.8, 0.1, 4.2, 0, 38]] });
