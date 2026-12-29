// Streets and squares where nobody drives but people shop: `strolled` in tools/cities/<id>.mjs. Fronts are found by the streets with cars, and by them alone every house on a pedestrian street would show it a blank wall.
import { PLACE } from './cities/index.mjs';

const WALK = 14; // metres from the front of a house to the middle of such a street, or to the edge of a square
const legs = (PLACE.strolled || []).flatMap((line, street) => {
  let from = 0;
  return Array.from({ length: line.length / 2 - 1 }, (_, k) => { const [ax, az, bx, bz] = line.slice(k * 2, k * 2 + 4), l = Math.hypot(bx - ax, bz - az); return { street, ax, az, dx: (bx - ax) / l, dz: (bz - az) / l, l, from: (from += l) - l }; });
});

/** The street of that kind that a wall looks at, or null: { street: which one, d: how far away, s: how far along it, side: 1 or -1 }. x, z: the middle of the wall. nx, nz: which way it looks. */
export function strolled(x, z, nx, nz) {
  let best = null;
  for (const { street, ax, az, dx, dz, l, from } of legs) {
    const t = Math.max(0, Math.min(l, (x - ax) * dx + (z - az) * dz)), ex = ax + dx * t - x, ez = az + dz * t - z, d = Math.hypot(ex, ez);
    if (d > WALK || Math.abs(nx * dx + nz * dz) > 0.7 || (d > 1.5 && (ex * nx + ez * nz) / d < 0.7) || (best && d >= best.d)) continue;
    best = { street, d, s: from + t, side: dx * -ez + dz * ex < 0 ? -1 : 1 };
  }
  return best;
}
