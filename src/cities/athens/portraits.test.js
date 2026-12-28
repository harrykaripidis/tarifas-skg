import assert from 'node:assert/strict';
import test from 'node:test';
import { corners } from '../../../tools/corner-files.mjs';
import { run } from './portraits/brought.js';
import { CORNERS } from './portraits/index.js';

/** What a portrait is without its code: that is another function each time. */
const plain = (of) => JSON.stringify(of, (_, v) => (typeof v === 'function' ? 'draws' : v));

test('the built game finds the same houses in the file of a corner as everybody else, and may forget them', async () => {
  const names = Object.keys(CORNERS), files = await corners(names), read = (n) => new TextDecoder().decode(files.get(`${n}.js`));
  assert.equal(files.size, names.length);
  for (const n of names) {
    const { PORTRAITS } = await CORNERS[n][1](), made = run(read(n)).PORTRAITS;
    assert.equal(plain(made), plain(PORTRAITS), n);
    assert.notEqual(made, run(read(n)).PORTRAITS, 'nothing keeps what was run before');
  }
});
test('a corner that imports what the built game does not give it is found when the pieces are made', async () => {
  await assert.rejects(corners(['index']), /may only import what is in SHARED/);
});
