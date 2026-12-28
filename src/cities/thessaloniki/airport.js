// The airport: boards over its roads and at every fork, and its runways, taxiways and aprons laid over the ground (apron-map.js, made by tools/apron.mjs from OpenStreetMap's aeroway data). Without them it is a park with too many streets: whoever came for the taxis went up to the departures (26 December 2026).
// One of the `sites` of Thessaloniki (ground.js). Where the boards are and what they say: tools/cities/thessaloniki-airport.mjs, and airport-map.js, which tools/airport.mjs makes from it. How they look: src/world/gantry.js.
import { CHUNK } from '../../../tools/geo.mjs';
import { overhead } from '../../world/gantry.js';
import { lay } from '../../world/grounds.js';
import { GANTRIES, NOSES } from './airport-map.js';
import { MARKINGS, SURFACES } from './apron-map.js';

export const { walls, build, boards } = overhead(GANTRIES, NOSES);

const FAR = [75, 32], WIDE = [9, 4.5]; // metres before a board over the lanes and one at a nose in which no tree stands in front of it, and to each side of the line on which one looks at it
const VIEWS = [GANTRIES, NOSES].flatMap((all, k) => all.map(([x, z, a]) => ({ x: x / 10, z: z / 10, u: Math.cos(a / 1000), v: Math.sin(a / 1000), far: FAR[k], wide: WIDE[k] })));
const Q = 1 / 50;
/** The aeroway surfaces as polygons with their boxes: [x0, z0, x1, z1]. */
const SURF = SURFACES.map(([kind, ...p]) => {
  const b = [1e9, 1e9, -1e9, -1e9];
  for (let k = 0; k < p.length; k += 2) (b[0] = Math.min(b[0], p[k])), (b[1] = Math.min(b[1], p[k + 1])), (b[2] = Math.max(b[2], p[k])), (b[3] = Math.max(b[3], p[k + 1]));
  return { kind, p, b };
});
const MARKS = MARKINGS.map((m) => ({ m, b: [Math.min(m[0], m[2]), Math.min(m[1], m[3]), Math.max(m[0], m[2]), Math.max(m[1], m[3])] }));
const FROM = ['grass', 'forest', 'ground', 'site', 'pitch', 'sand', 'rock', 'earth', 'wood', 'track', 'lot'];
const inside = (x, z, p) => {
  let odd = false;
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
    const xi = p[i], zi = p[i + 1], xj = p[j], zj = p[j + 1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) odd = !odd;
  }
  return odd;
};
const meets = (b, x, z, m = 0) => b[0] < x + CHUNK + m && b[2] > x - m && b[1] < z + CHUNK + m && b[3] > z - m;

/** Takes the trees and things away that would hide a board, and those that stand on a runway, taxiway or apron. */
export function tend(c) {
  const ox = c.ox, oz = c.oz, near = VIEWS.filter(({ x, z }) => x > ox - FAR[0] && x < ox + CHUNK + FAR[0] && z > oz - FAR[0] && z < oz + CHUNK + FAR[0]);
  const hides = (x, z) => near.some((o) => { const dx = x - o.x, dz = z - o.z, on = -dx * o.u - dz * o.v; return on > -4 && on < o.far && Math.abs(dz * o.u - dx * o.v) < o.wide; });
  const local = SURF.filter((s) => meets(s.b, ox, oz)), marks = MARKS.filter((s) => meets(s.b, ox, oz, 2));
  const paved = (x, z) => local.some((s) => x >= s.b[0] && x <= s.b[2] && z >= s.b[1] && z <= s.b[3] && inside(x, z, s.p));
  for (const name of ['trees', 'stuff', 'lamps']) {
    const T = c.s[name];
    if (!T || (!local.length && !near.length)) continue;
    const keep = [];
    for (let k = 0; k + 3 < T.length; k += 4) {
      const x = ox + T[k] * Q, z = oz + T[k + 1] * Q;
      if (!hides(x, z) && !paved(x, z)) keep.push(T[k], T[k + 1], T[k + 2], T[k + 3]);
    }
    c.s[name] = Int16Array.from(keep);
  }
  for (const s of local) lay(c, ox, oz, 'lot', FROM, s.p);
  if (marks.length) {
    const out = [];
    for (const { m } of marks) {
      const mx = (m[0] + m[2]) / 2, mz = (m[1] + m[3]) / 2;
      if (mx < ox - 1 || mx > ox + CHUNK + 1 || mz < oz - 1 || mz > oz + CHUNK + 1) continue;
      out.push(Math.round((m[0] - ox) / Q), Math.round((m[1] - oz) / Q), Math.round((m[2] - ox) / Q), Math.round((m[3] - oz) / Q), m[4], m[5]);
    }
    if (out.length) c.s.mark = Int16Array.from([...(c.s.mark || []), ...out]);
  }
}
