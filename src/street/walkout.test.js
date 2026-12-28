// The strike of the metro in the street: who waits at an entrance, and that they are gone again.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.location = new URL('http://localhost/?q=light');
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
globalThis.localStorage = { getItem: () => null, setItem() {} };
const { Walkout } = await import('./walkout.js');

const NOON = Date.parse('2026-12-29T12:30:00+02:00');
/** A street along x, and entrances to the right of it, at so many metres. */
// three wait at each: ?q=light is a phone
function town(...at) {
  const e = { main: true, cls: 2, name: 1, len: 1000, sides: [1, 1], hw: 5 }, put = [];
  const g = {
    car: { x: 0, z: 0, h: 0 }, clock: { now: NOON }, metro: { trains: {}, stations: [{ name: 'Συγγρού-Φιξ', latin: 'Syngrou-Fix', ents: at.map((x) => [x, 15, 0, 4.4, 9.5]) }] },
    city: { around: () => [1], H: () => 0, barred: () => false }, people: { actors: [], side: (_, s, sgn) => [s - 500, 6 * sgn, 1, 0] },
    nav: { nearest: (x) => ({ e, s: x + 500, x, z: 0 }), at: (_, s) => [s - 500, 0, 1, 0], shut: { off: () => false }, offRoad: (x, z) => Math.abs(z) > 5 },
  };
  g.fares = { hail: [], drop: (p) => (g.fares.hail = g.fares.hail.filter((q) => q !== p)) };
  const st = { g, frame: 7, things: { put: (...a) => (put.push(a), a), drop: (a) => put.splice(put.indexOf(a), 1) } };
  return { g, put, w: new Walkout(st) };
}
test('for as long as it lasts they stand side by side at the kerb of an entrance, under a banner, and no train runs', () => {
  const { g, put, w } = town(60), { fares } = g;
  w.update(true);
  assert.deepEqual([put.length, fares.hail.length, g.metro.trains.still, w.nearest.name], [1, 3, true, 'Συγγρού-Φιξ']);
  for (const [i, p] of fares.hail.entries()) {
    assert.ok(p.z >= 6 && p.z < 7 && Math.abs(p.x - 60) < 4 && Math.sin(p.h) < -0.99, `${p.x} ${p.z} ${p.h}`); // looking at the street
    for (const q of fares.hail.slice(i + 1)) assert.ok(Math.hypot(p.x - q.x, p.z - q.z) > 1);
  }
  w.update(true);
  assert.equal(fares.hail.length, 3, 'once');
  g.clock.now = NOON + 2 * 3600e3, g.car.x = -200, w.update(true);
  assert.deepEqual([put.length, fares.hail.length, g.metro.trains.still, w.nearest], [0, 0, false, null]);
});
test('a station with many entrances has one crowd at each place, not one at each flight of stairs', () => {
  const { g, put, w } = town(40, 60, 120);
  w.update(true);
  assert.deepEqual([put.length, g.fares.hail.length], [3, 6]);
});
