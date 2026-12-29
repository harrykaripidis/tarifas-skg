// The sea stays off the streets of Patra: tools/dry.mjs.
import assert from 'node:assert/strict';
import test from 'node:test';

process.env.CITY_ID = 'patra'; // before anything asks which city it is
const { theGround } = await import('../../../tools/camber.mjs'), { low } = await import('../../../tools/dry.mjs');

test('no street by the sea lies in it: CITY_ID=patra node tools/dry.mjs', () => {
  const { nav, base, sheet } = theGround();
  assert.deepEqual([...low(base, nav, sheet)], []);
});
