// A page has the centre always, but the south and the western suburbs only once it needs them, one without the other too. No car may lean over where the ground of one ends (29 Dec 2026, Λαοδικείας and Γέμελου: by 50 degrees).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CENTRE, DYTIKA, makeHeight, SOUTH, WEST } from '../../tools/geo.mjs';
import { readHeights } from '../../tools/gentle.mjs';
import { inPublic } from '../../tools/whole.mjs';
import { over } from './over.js';

const own = (name, of) => makeHeight(readHeights(inPublic(`${name}/height.bin`)), of), here = own('map', CENTRE), south = own('south', SOUTH), west = own('dytika', DYTIKA);
/** How steep it is across the line at x, z, as a car there feels it: see normal() in city.js. */
const lean = (H, x, z) => (Math.atan(Math.hypot(H(x - 12.5, z) - H(x + 12.5, z), H(x, z - 12.5) - H(x, z + 12.5)) / 25) * 180) / Math.PI;
const steepest = (H, line) => line.reduce((most, p) => Math.max(most, lean(H, ...p)), 0), along = (from, to, at) => Array.from({ length: Math.floor((to - from) / 5) }, (_, k) => at(from + k * 5));

test('where one part of the map ends the ground goes on, whichever of them are here', () => {
  const west2south = along(DYTIKA.x0, CENTRE.x0, (x) => [x, SOUTH.z0]), west2centre = along(CENTRE.z0 + 250, SOUTH.z0, (z) => [z < WEST.z0 ? CENTRE.x0 : WEST.x0, z]), centre2south = along(CENTRE.x0, CENTRE.x0 + (CENTRE.nx - 1) * 25, (x) => [x, CENTRE.z0 + (CENTRE.nz - 1) * 25]);
  const all = over(here, south, west);
  for (const [name, H] of [['all', all], ['no south', over(here, null, west)], ['no west', over(here, south, null)], ['only the centre', over(here, null, null)]]) for (const [line, points] of Object.entries({ west2south, west2centre, centre2south })) {
    const [is, real] = [steepest(H, points), steepest(all, points)];
    assert.ok(is < real + 3, `${name}, ${line}: ${is.toFixed()} degrees, and with all of them ${real.toFixed()}`);
  }
});

test('the ground at the crossing of Λαοδικείας and Γέμελου is the same before the south is here', () => {
  const [half, all] = [over(here, null, west), over(here, south, west)];
  for (const [x, z] of [[-7890, 743], [-7903, 750], [-7920, 758]]) assert.ok(Math.abs(half(x, z) - all(x, z)) < 0.5 && lean(half, x, z) < 6, `${x}, ${z}: ${half(x, z)}, ${all(x, z)}, ${lean(half, x, z)}`);
});
