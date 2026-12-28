// What stands on the islands of the avenues, where photographs show it (PLACE.islands): not in the map, so that nobody has to download it again:  node tools/islands.mjs
// Writes src/cities/<id>/islands.js; src/world/islands.js reads it when a piece of the map comes in, and makes up what nobody has looked at.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FACT } from '../src/world/islands.js';
import { PLACE } from './cities/index.mjs';
import { everything } from './dividers.mjs';
import { inCity } from './whole.mjs';

const { abs, hypot, min, round } = Math;
const ONE = 150; // metres: ends of streets of the same name that are further apart belong to two avenues
const SLACK = 6; // metres that a point may be off the straight line and be left out

/** Points that a straight line does as well as. */
function plain(pts) {
  const [a, b] = [pts[0], pts.at(-1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1;
  let far = 0, at = 0;
  pts.forEach((p, k) => { const d = k && k < pts.length - 1 ? abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l : 0; if (d > far) (far = d), (at = k); });
  return far > SLACK ? [...plain(pts.slice(0, at + 1)), ...plain(pts.slice(at)).slice(1)] : [a, b];
}
/** The streets of an avenue: all of that name that hang together with the one nearest to a place. */
function avenue(nav, { name, x, z }) {
  const all = nav.edges.filter((e) => e?.one && e.cls <= 3 && nav.names[e.name]?.[0] === name), ends = (e) => [e.pts[0], e.pts.at(-1)];
  const far = (e) => min(...e.pts.map(([a, b]) => hypot(a - x, b - z))), first = all.sort((a, b) => far(a) - far(b))[0];
  if (!first || far(first) > 400) throw new Error(`no ${name} at ${x}, ${z}`);
  const mine = [first], rest = new Set(all.slice(1));
  for (const e of mine) for (const o of rest) if (ends(e).some(([a, b]) => ends(o).some(([p, q]) => hypot(a - p, b - q) < ONE))) mine.push(o), rest.delete(o);
  return mine;
}
/** [what is known, as FACT has it, x, z in metres, and from there on how much further each point is]. */
export function islands(nav) {
  return (PLACE.islands || []).flatMap(({ what, ...place }) => {
    const fact = what.reduce((f, w) => f | FACT[w], 0), runs = [], ends = new Map();
    for (const e of avenue(nav, place)) {
      const [, , dx, dz] = nav.at(e, e.len / 2, 1);
      if (!(dx > 0 || (dx === 0 && dz > 0))) continue; // one side of it is enough
      runs.push({ a: e.a, b: e.b, pts: [...e.pts] });
    }
    for (const r of runs) ends.set(r.a, r);
    for (const r of runs) for (let next; r.pts && (next = ends.get(r.b)) && next !== r && next.pts; ) r.pts.push(...next.pts.slice(1)), (r.b = next.b), (next.pts = null);
    return runs.filter((r) => r.pts).map(({ pts }) => { let [x, z] = [0, 0]; return [fact, ...plain(pts).flatMap(([a, b]) => { const p = [round(a), round(b)], step = [p[0] - x, p[1] - z]; [x, z] = p; return step; })]; });
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = islands(everything());
  fs.writeFileSync(inCity('islands.js'), `// Written by tools/islands.mjs, which says what the numbers mean.\nexport const ISLANDS = ${JSON.stringify(all).replaceAll('],[', '],\n[')};\n`);
  console.log(all.length, 'runs of islands known');
}
