// The airport: boards over its roads and at every fork. Without them it is a park with too many streets: whoever came for the taxis went up to the departures (26 December 2026).
// One of the `sites` of Thessaloniki (ground.js). Where they are and what they say: tools/cities/thessaloniki-airport.mjs, and airport-map.js, which tools/airport.mjs makes from it. How they look: src/world/gantry.js.
import { CHUNK } from '../../../tools/geo.mjs';
import { overhead } from '../../world/gantry.js';
import { GANTRIES, NOSES } from './airport-map.js';

export const { walls, build, boards } = overhead(GANTRIES, NOSES);

const FAR = [75, 32], WIDE = [9, 4.5]; // metres before a board over the lanes and one at a nose in which no tree stands in front of it, and to each side of the line on which one looks at it
const VIEWS = [GANTRIES, NOSES].flatMap((all, k) => all.map(([x, z, a]) => ({ x: x / 10, z: z / 10, u: Math.cos(a / 1000), v: Math.sin(a / 1000), far: FAR[k], wide: WIDE[k] })));
/** Takes the trees away that would hide a board. */
export function tend(c) {
  const near = VIEWS.filter(({ x, z }) => x > c.ox - FAR[0] && x < c.ox + CHUNK + FAR[0] && z > c.oz - FAR[0] && z < c.oz + CHUNK + FAR[0]), T = near.length && c.s.trees;
  if (!T) return;
  const hides = (k) => { const x = c.ox + T[k] / 50, z = c.oz + T[k + 1] / 50; return near.some((o) => { const dx = x - o.x, dz = z - o.z, on = -dx * o.u - dz * o.v; return on > -4 && on < o.far && Math.abs(dz * o.u - dx * o.v) < o.wide; }); };
  c.s.trees = Int16Array.from(T.filter((_, k) => !hides(k - (k % 4))));
}
