// Πλατεία Γεωργίου: the eight beds round its two fountains, with a low hedge and grass in them, and the benches that look at the water. The map paves the square from side to side.
// One of the `sites` (ground.js). Outlines and benches: © OpenStreetMap contributors, ODbL.
import { bound, here, lay, meets } from '../../world/grounds.js';

const Q = 1 / 50, GRASS = 3, PAVED = [1, 2, 8], BUSH = 6, BENCH = 5, APART = 1.15, IN = 0.45; // layers of the ground, a sort of tree and a sort of thing (props.js); metres between two bushes, and from the rim of a bed
/** The fountains, west and east: they are what the benches look at. */
const WATER = [[-24.3, -24.7], [29.8, 29.1]];
export const BEDS = [
  [[15.3, 37.9], [19.3, 34.1], [28.0, 43.3], [24.0, 47.0]],
  [[40.1, 33.9], [44.1, 38.2], [47.4, 35.1], [43.5, 30.8]],
  [[33.9, 18.6], [38.4, 14.6], [45.8, 22.8], [41.2, 26.9]],
  [[31.0, 45.7], [30.8, 43.1], [34.1, 39.7], [38.1, 43.7], [33.9, 48.2]],
  [[-22.9, -38.1], [-23.1, -41.3], [-20.1, -44.4], [-10.8, -33.9], [-14.7, -29.8]],
  [[-33.4, -40.1], [-29.5, -35.5], [-26.9, -38.1], [-26.9, -41.0], [-29.3, -43.9]],
  [[-43.1, -20.5], [-40.7, -23.2], [-38.1, -23.3], [-29.3, -14.4], [-33.3, -10.4]],
  [[-39.8, -24.9], [-35.1, -28.9], [-39.3, -33.8], [-44.0, -29.8]],
];
export const BENCHES = [[18.4, 25.7], [25.7, 20.5], [20.6, 33.6], [24.3, 37.5], [31.3, 40.9], [39.8, 32.9], [38.9, 26.3], [35.3, 22.2], [-35.6, -22.2], [-31.8, -18.0], [-22.8, -34.9], [-17.2, -29.9], [-30.1, -11.8], [-12.0, -30.4], [-27.0, -35.2], [-35.4, -26.3], [-44.4, -31.2], [-32.9, -42.0], [47.1, 38.9], [36.0, 48.3]];

/** The bushes along the rim of a bed, a little inside of it. */
export function hedge(bed) {
  const [mx, mz] = [0, 1].map((k) => bed.reduce((s, p) => s + p[k], 0) / bed.length), out = [];
  const r = bed.map(([x, z]) => { const l = Math.hypot(mx - x, mz - z); return [x + ((mx - x) / l) * IN * 1.4, z + ((mz - z) / l) * IN * 1.4]; });
  r.forEach(([x, z], k) => { const [X, Z] = r[(k + 1) % r.length], n = Math.max(1, Math.round(Math.hypot(X - x, Z - z) / APART)); for (let i = 0; i < n; i++) out.push([x + ((X - x) * i) / n, z + ((Z - z) * i) / n]); });
  return out;
}
/** Which way a bench is turned: what is behind it is on the right of its heading. */
export function turned([x, z]) {
  const [w] = WATER.toSorted((a, b) => Math.hypot(a[0] - x, a[1] - z) - Math.hypot(b[0] - x, b[1] - z)), l = Math.hypot(x - w[0], z - w[1]);
  return Math.atan2(-(x - w[0]) / l, (z - w[1]) / l);
}

/** Changes a piece of the map as it comes in. */
export function tend(c, i, j, fine) {
  const { ox, oz, s } = c, at = (x, z) => [Math.round((x - ox) / Q), Math.round((z - oz) / Q)], trees = [], stuff = [];
  for (const bed of BEDS) {
    if (!meets(bound(bed.flat()), ox, oz)) continue;
    lay(c, ox, oz, GRASS, PAVED, bed.flat());
    hedge(bed).forEach(([x, z], k) => { if (here(x, z, ox, oz) && (fine || k % 2 === 0)) trees.push(...at(x, z), BUSH, 55 + (k % 3) * 4); });
  }
  for (const b of BENCHES) if (here(...b, ox, oz)) stuff.push(...at(...b), Math.round(turned(b) * 1000), BENCH);
  if (trees.length) s.trees = Int16Array.from([...(s.trees || []), ...trees]);
  if (stuff.length) s.stuff = Int16Array.from([...(s.stuff || []), ...stuff]);
}
