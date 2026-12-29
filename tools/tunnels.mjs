// Roads that go through a hill. The map of the south lets every tunnel down by as much as a street above it needs, and no further (bridges.mjs), so where a hill of 25 m stands on it the road climbed over the hill, five metres under its streets,
// and came down again at 10 %: an underpass 600 m long. This makes it run straight between the two places that `tunnels` in tools/cities/athens.mjs names, as high at both as it is there, in the map as it is:
//   node tools/tunnels.mjs     after viaducts.mjs; then camber.mjs and pieces.mjs
// Patra, which is one sheet: CITY_ID=patra, before camber.mjs and again after even.mjs, and then its own map/ in place of south/.
//   public/south/graph.json    how deep these streets are (`lifts`)
//   public/south/c/*.bin       the pieces that they run through, with ceilings no higher than a tunnel has
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CITY } from '#here';
import { STEP } from './bridges.mjs';
import { PLACE } from './cities/index.mjs';
import { readHeights } from './gentle.mjs';
import { central, CENTRE, makeHeight, SOUTH } from './geo.mjs';
import { patcher, piecesOf, write } from './patch.mjs';
import { inPublic, whole } from './whole.mjs';
import { liftAt, onStreet } from '../src/game/decks.js';
import { Nav } from '../src/game/nav.js';

const NEAR = 3, SEEN = 0.06; // metres: a new map may have moved the street by so much; and nobody sees that

/** The streets of every tunnel, with the metres from the start of the first to each, and to the two places between which it runs straight. */
export const bores = (nav) => (PLACE.tunnels || []).map(({ streets, from, to }) => {
  let far = 0;
  const all = streets.map(([x, z]) => {
    const e = nav.nearest(x, z, NEAR + 3, (o) => { const [mx, mz] = nav.at(o, o.len / 2); return o.main && o.up && Math.hypot(mx - x, mz - z) < NEAR; })?.e;
    if (!e) throw new Error(`no tunnel any more at ${x}, ${z}: see \`tunnels\` in tools/cities`);
    const begins = far;
    return (far += e.len), { e, begins };
  });
  const place = ([x, z]) => all.map(({ e, begins }) => { const [d, s] = onStreet(e, x, z); return [d, begins + s]; }).sort((a, b) => a[0] - b[0])[0][1];
  return { all, ends: [place(from), place(to)] };
});
/** How high these streets are when they run straight between those places: street -> metres above the ground, at so many places evenly from one end to the other. */
export function straight(nav, H, list = bores(nav)) {
  const out = new Map();
  for (const { all, ends } of list) {
    const road = (far) => { const { e, begins } = all.findLast((o) => o.begins <= far), s = far - begins; return H(...nav.at(e, s)) + liftAt(e, s); }, [y0, y1] = ends.map(road);
    for (const { e, begins } of all) {
      const n = Math.max(1, Math.round(e.len / STEP));
      out.set(e, Array.from({ length: n + 1 }, (_, k) => {
        const s = (k / n) * e.len, t = (begins + s - ends[0]) / (ends[1] - ends[0]);
        return Math.round((t < 0 || t > 1 ? liftAt(e, s) : Math.min(0, y0 + (y1 - y0) * t - H(...nav.at(e, s)))) * 100) / 100;
      }));
    }
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { graph, places } = whole(), nav = new Nav().read(graph, places), OF = CITY.south ? 'south' : 'map', said = JSON.parse(fs.readFileSync(inPublic(`${OF}/graph.json`), 'utf8')), list = bores(nav), now = new Set();
  const centre = makeHeight(readHeights(inPublic('map/height.bin')), CENTRE), south = CITY.south && makeHeight(readHeights(inPublic('south/height.bin')), SOUTH), H = (x, z) => (!south || central(x, z) ? centre : south)(x, z);
  for (const [e, up] of straight(nav, H, list)) if (up.length !== e.up.length || up.some((v, k) => Math.abs(v - e.up[k]) > SEEN)) (e.up = up), now.add(e.i);
  for (const { all } of list) for (const { e } of all) (e.roof = true), (e.bore = true); // the map no longer says which streets it calls a tunnel
  const lifts = new Map(said.lifts), changed = nav.edges.filter((e) => now.has(e.i));
  for (const e of changed) lifts.set(e.i, e.up.map((v) => Math.round(v * 100)));
  if (changed.length) fs.writeFileSync(inPublic(`${OF}/graph.json`), JSON.stringify({ ...said, lifts: [...lifts].sort((a, b) => a[0] - b[0]) }));
  const patch = patcher(nav, H, (e) => now.has(e.i)), gone = {};
  let pieces = 0;
  for (const name of piecesOf(nav, changed)) {
    const file = inPublic(`${OF}/c/${name}.bin`), r = fs.existsSync(file) && patch(name, file);
    if (!r) continue;
    write(file, r.c), pieces++;
    for (const [k, n] of Object.entries(r.gone)) gone[k] = (gone[k] || 0) + n;
  }
  console.log(`${changed.length} streets run straight through their hill now, in ${pieces} pieces; the deepest is ${Math.max(...changed.flatMap((e) => e.up.map((v) => -v)), 0).toFixed(1)} m down. Gone from them:`, Object.entries(gone).map(([k, n]) => `${n} ${k}`).join(', ') || 'nothing');
}
