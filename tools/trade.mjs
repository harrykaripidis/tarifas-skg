// Which houses have shops at street level, and how many: src/world/trade.js. tools/pieces.mjs calls this before the site is built, so it always belongs to the map as it is.
// OpenStreetMap knows a shop in ten, so the map had to guess: one of them within 45 metres, also round the corner, and every house of a quiet street had shops. Here the shops of Overture Maps (tools/fetch-trades.py)
// come to those of the map, each goes to the front that it stands at, and a front counts those along its own street only.
// How often a house has shops that nobody lists follows from 104 photographs of the streets of Athens (Mapillary, 27 Dec 2026): some shop is in sight in 3 of 38 where none of these is along 90 metres of
// the street, in 14 of 31 with one or two, in 21 of 35 with more. A photograph shows two or three houses, and one of them may be the one with the shop that is listed.
import { CHUNK, Hash, X0, Z0, rnd } from './geo.mjs';
import { packed, square } from '../src/world/trade.js';

const NEAR = 16, SAME = 12, ALONG = 45; // metres: from a shop to the front it stands at, between two entries for one shop, and how far along the street a front looks
const PUBLIC = 5, { hypot, max, min } = Math;
/** The chance of shops for a house at which none is known. n: how many there are along its street, cls: what kind of street, from 0 for a motorway to 4 for a side street, market: whether the map itself counts eight and more round it. */
export const chance = (n, cls, market) => max(n > 11 ? 0.9 : n > 5 ? 0.5 : n > 2 ? 0.3 : n ? 0.15 : cls < 4 ? 0.06 : 0.03, cls < 3 ? (n > 2 ? 0.9 : 0.5) : 0, market ? 0.6 : 0);
/** How many of the shop windows have a sign, as `fronts` in chunk.worker.js counts it. */
export const level = (n, cls) => min(3, (n > 11 ? 3 : n > 5 ? 2 : n ? 1 : 0) + (cls < 3 && n > 2 ? 1 : 0));

/** The files. walls, at: as numbers() in numbers.mjs leaves them in `told`. shops: [x, z] of those on the map, more: the same of those that Overture knows. told: takes how many shops found a front. */
export function trade({ walls, at }, shops, more, told = {}) {
  const hash = new Hash(20), known = new Hash(20), rows = new Map(), houses = new Map();
  for (const w of walls) if (w.house) hash.insert(min(w.a[0], w.b[0]), min(w.a[1], w.b[1]), max(w.a[0], w.b[0]), max(w.a[1], w.b[1]), w);
  const away = (w, x, z) => { const dx = w.b[0] - w.a[0], dz = w.b[1] - w.a[1], t = min(1, max(0, ((x - w.a[0]) * dx + (z - w.a[1]) * dz) / (dx * dx + dz * dz))); return hypot(w.a[0] + dx * t - x, w.a[1] + dz * t - z); };
  const put = (x, z) => {
    let near = NEAR, on = null;
    for (const w of hash.query(x - NEAR, z - NEAR, x + NEAR, z + NEAR)) { const d = away(w, x, z); if (d < near) (near = d), (on = w); }
    if (!on) return;
    (rows.get(on.street) ?? rows.set(on.street, []).get(on.street)).push(on.house.along), (on.shops = (on.shops || 0) + 1), (told.used = (told.used || 0) + 1);
  };
  for (const [x, z] of shops) known.insert(x, z, x, z, [x, z]), put(x, z);
  for (const [x, z] of more) if (![...known.query(x - SAME, z - SAME, x + SAME, z + SAME)].some((p) => hypot(p[0] - x, p[1] - z) < SAME)) put(x, z);
  for (const w of walls) {
    const row = rows.get(w.street) || [], n = w.house ? row.filter((s) => Math.abs(s - w.house.along) < ALONG).length : 0;
    (w.n = n), (houses.get(w.h) ?? houses.set(w.h, []).get(w.h)).push(w);
  }
  for (const all of houses.values()) {
    const own = all.some((w) => w.shops), { x, z } = all[0], best = all.reduce((a, b) => (chance(b.n, b.cls, b.busy > 2) > chance(a.n, a.cls, a.busy > 2) ? b : a)); // a public building has shops only where one is known
    const has = own || (!all.some((w) => w.style === PUBLIC) && rnd(Math.round(x), Math.round(z), 97) < chance(best.n, best.cls, best.busy > 2));
    const sells = new Set(own ? all.filter((w) => w.shops).map((w) => w.street) : [best.street]);
    for (const w of all) w.level = has ? max(level(w.n, w.cls), sells.has(w.street) ? 1 : 0) : 0;
  }
  const files = new Map();
  for (const [sheet, i, j, mine] of at) {
    const k = square(sheet, i, j), row = packed(i, j, mine.map((w) => w.level));
    files.set(k, files.has(k) ? Buffer.concat([files.get(k), row]) : row);
  }
  return files;
}
/** The shops on the pieces of the map, in metres. pieces: as in numbers.mjs. */
export const mapped = (pieces) => pieces.flatMap(([, i, j, , shops]) => shops.map(([x, z]) => [X0 + i * CHUNK + x / 50, Z0 + j * CHUNK + z / 50]));
