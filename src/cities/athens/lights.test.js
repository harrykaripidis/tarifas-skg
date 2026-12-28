// Lights that got the other green by hand.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CITY } from '#here';
import { Nav } from '../../game/nav.js';
import { Pieces } from '../../game/pieces.js';
import { cut } from '../../../tools/pieces.mjs';
import { swaps } from '../../../tools/swaps.mjs';
import { whole } from '../../../tools/whole.mjs';
import { PLACE } from '../../../tools/cities/index.mjs';

test('at 31 junctions one of the big streets has the other green, in the centre and in the south, and the pieces that a page loads say so', { skip: CITY.id !== 'athens' }, async () => {
  const { graph, places, stops } = whole(), nav = new Nav().read(graph, places), files = cut(graph, places, stops);
  assert.deepEqual(graph.swap, swaps({ graph, places }, PLACE.swaps), 'node tools/swaps.mjs, then relight, pieces and avenues');
  assert.equal(new Set(graph.swap.map(([i, dir]) => nav.edges[i].stop[dir].cl)).size, 31);
  for (const [x, z] of [PLACE.swaps[0], PLACE.swaps[4]]) { // Πειραιώς, and Ανδρέα Παπανδρέου in Glyfada
    const page = new Pieces(new Nav(), async (k) => JSON.parse(JSON.stringify(files.get(k)))), says = (e) => [e.i, e.wary, e.after, ...[1, -1].map((d) => e.stop?.[d]?.ph)];
    await page.begin({ x, z, wide: 700, side: 700 });
    const near = nav.edges.filter((e) => page.nav.edges[e.i]);
    assert.ok(near.some((e) => [1, -1].some((d) => e.stop?.[d]?.swapped)));
    for (const e of near) assert.deepEqual(says(page.nav.edges[e.i]), says(e));
  }
});
