// The fast roads of Thessaloniki climb evenly, over their bridges too (tools/even.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

process.env.CITY_ID = 'thessaloniki';
const { inPublic, whole } = await import('../../../tools/whole.mjs'), only = { skip: !existsSync(inPublic('map/graph.json')) && 'its map is not here yet' };
const { isFast, steepness } = await import('../../../tools/even.mjs'), { CENTRE, makeHeight } = await import('../../../tools/geo.mjs'), { readHeights } = await import('../../../tools/gentle.mjs'), { Nav } = await import('../../game/nav.js');

test('the ring road does not go up and down at every junction: CITY_ID=thessaloniki node tools/even.mjs', only, () => {
  const { graph, places } = whole(), nav = new Nav().read(graph, places), H = makeHeight(readHeights(inPublic('map/height.bin')), CENTRE);
  const { over, lots, most } = steepness(nav, H, (e) => isFast(e) && /Περιφερειακή Οδός/.test(nav.names[e.name]?.[0] || ''));
  assert.ok(over < 0.05, `${(over * 100).toFixed(1)} % of it is steeper than 7 %: it was 11.5`);
  assert.ok(lots < 0.006, `${(lots * 100).toFixed(1)} % is steeper than 10 %: it was 2.7`);
  assert.ok(most < 0.14, `${(most * 100).toFixed(0)} % at the most: it was 21`);
});
