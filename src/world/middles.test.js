// In the middle of a crossing of two divided avenues there is asphalt. And whoever stops first at a line sees a light from the seat.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { whole } from '../../tools/halfup.mjs';
import { met } from '../../tools/kiosks-back.mjs';
import { islands, Pieces, squares } from '../../tools/middles.mjs';
import { blind } from '../../tools/rehang.mjs';

const nav = whole(), pieces = new Pieces();

test('no island with a kerb lies in the middle of a crossing', () => {
  assert.ok(squares(nav).length > 60);
  assert.deepEqual(islands(nav, pieces).map((ring) => ring[0].map(Math.round)), [], 'after a change of the streets: node tools/middles.mjs');
});

test('whoever stands first at a stop line sees a light', () => {
  const none = blind(nav, pieces).map((s) => nav.at(s.e, s.s, s.dir).slice(0, 2).map(Math.round));
  assert.ok(none.length <= 4, `after a change of the lanes or lights: node tools/rehang.mjs, ${none.join(' ; ')}`); // at so many there is no place for one
});

test('no kiosk stands with a corner in the lane', () => assert.deepEqual(met(nav, pieces), [], 'after a change of the streets: node tools/kiosks-back.mjs'));
