// Keeps the streets by the sea out of it. The heights know a point every 25 m, and one that lies in the water is a metre below it: where a street runs along the shore, the ground between two such points took the street
// down with it, and the sea stood on Ποσειδώνος in Ρίο. This lifts the points under and right beside a street to a little above the water. Bridges and the walks out to the end of a pier stay as they are.
//   CITY_ID=patra node tools/dry.mjs [--dry: only says what it would do]     on the map as it is, after camber.mjs and even.mjs; then pieces
import { fileURLToPath } from 'node:url';
import { putGround, theGround, under } from './camber.mjs';

export const LEAST = 0.8, BESIDE = 1; // metres above the sea, and how far beside the asphalt that still counts

/** The points of the ground on which a street rests and that are lower than that. */
export function low(h, nav, sheet) {
  const out = new Set();
  for (const e of nav.edges) if (e.cls <= 5 && !e.up) for (let s = 0, n = Math.ceil(e.len / 4); s <= n; s++) {
    const [x, z, dx, dz] = nav.at(e, (s / n) * e.len);
    for (const o of [-e.hw - BESIDE, 0, e.hw + BESIDE]) for (const k of (under(x - dz * o, z + dx * o, sheet) || []).slice(0, 3)) if (h[k] < LEAST - 0.01) out.add(k);
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = theGround(), solid = all.base.slice();
  for (const k of low(solid, all.nav, all.sheet)) solid[k] = LEAST;
  putGround(all, solid, process.argv.includes('--dry'));
}
