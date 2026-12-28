// The boards on the roads of Thessaloniki's airport (tools/cities/thessaloniki-airport.mjs):  CITY_ID=thessaloniki node tools/airport.mjs
// Writes src/cities/thessaloniki/airport-map.js, which airport.js beside it draws. Again after a change of the streets there; airport.test.js says when.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ALONG, FORKS } from './cities/thessaloniki-airport.mjs';
import { everything } from './dividers.mjs';
import { forks, gantries, noses } from './delta-signs.mjs';
import { inCity } from './whole.mjs';

const road = (e) => e.main && e.cls > 0 && e.cls < 5;
/** Every fork, and the places in between as forks that nothing leaves. */
export const found = (nav) => forks(nav, FORKS, road);
const between = (nav) => ALONG.map(([x, z, left, right]) => {
  const hit = nav.nearest(x, z, 12, road);
  if (!hit) throw new Error(`no road at ${x}, ${z}`);
  return { left, right, boards: [0], L: { fwd: [] }, R: { fwd: [] }, before: () => ({ e: hit.e, s: hit.s }) };
});

export function write(nav) {
  const all = found(nav), text = (rows) => `[\n${rows.map((r) => `  ${JSON.stringify(r)},\n`).join('')}]`;
  return `// Written by tools/airport.mjs. What the numbers mean: tools/delta-signs.mjs.\nexport const GANTRIES = ${text([...gantries(nav, all), ...gantries(nav, between(nav))])};\nexport const NOSES = ${text(noses(nav, all))};\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const said = write(everything());
  writeFileSync(inCity('airport-map.js'), said), console.log(said);
}
