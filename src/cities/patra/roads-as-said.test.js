// What people who live in Patra said about its roads, and the map did not know: `newer`, `left` and `tunnels` in tools/cities/patra.mjs.
import assert from 'node:assert/strict';
import test from 'node:test';

process.env.CITY_ID = 'patra'; // before anything asks which city it is
const { theGround } = await import('../../../tools/camber.mjs'), { bores } = await import('../../../tools/tunnels.mjs'), { makeHeight } = await import('../../../tools/geo.mjs'), { liftAt } = await import('../../game/decks.js');
const { nav, base, sheet } = theGround(), H = makeHeight(base, sheet);

test('Κορίνθου has two lanes, and cars along its left-hand kerb only', () => {
  const lined = nav.edges.filter((e) => nav.names[e.name]?.[0] === 'Κορίνθου' && e.kerbleft);
  assert.ok(lined.length > 10, `${lined.length} streets`);
  for (const e of lined) assert.ok(e.fwd.length === 2 && !e.kerbside, `street ${e.i}: ${e.fwd.length} lanes`);
});

test('a road through a hill does not climb over it: CITY_ID=patra node tools/tunnels.mjs', () => {
  const list = bores(nav);
  assert.equal(list.length, 12);
  for (const { all } of list) for (const { e } of all) for (let s = 0; s + 20 < e.len; s += 10) {
    const y = (d) => H(...nav.at(e, d)) + liftAt(e, d);
    assert.ok(Math.abs(y(s + 20) - y(s)) / 20 < 0.09, `street ${e.i} climbs ${(((y(s + 20) - y(s)) / 20) * 100).toFixed(0)} % at ${s} m`);
  }
});
