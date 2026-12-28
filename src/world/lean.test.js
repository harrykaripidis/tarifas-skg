import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

const all = [];
globalThis.Worker = class {
  constructor() { all.push(this), (this.said = []); }
  postMessage(m) { this.said.push(m); }
  terminate() { this.gone = true; }
};
const { lighter } = await import('./lean.js');
/** A thing with more triangles than are left alone. */
const thing = () => new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshBasicMaterial());
const answer = (w) => { const { id, index } = w.said.at(-1); w.onmessage({ data: { id, out: [Uint32Array.from(index.slice(0, 30))] } }); };

test('the worker that makes models lighter goes when nobody has asked for a while, with all the memory it took, and comes back for the next one', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const one = thing(), first = lighter(one, 0.01);
  assert.equal(all.length, 1);
  t.mock.timers.tick(10e3);
  assert.ok(!all[0].gone, 'not while it works, however long that takes');
  answer(all[0]), await first;
  assert.equal(one.geometry.index.count, 30);
  t.mock.timers.tick(2000);
  const second = lighter(thing(), 0.01);
  assert.equal(all.length, 1, 'the same one, as long as there is work');
  t.mock.timers.tick(2000);
  assert.ok(!all[0].gone);
  answer(all[0]), await second;
  t.mock.timers.tick(3000);
  assert.ok(all[0].gone);
  const three = thing(), third = lighter(three, 0.01);
  assert.equal(all.length, 2);
  answer(all[1]), await third;
  assert.equal(three.geometry.index.count, 30);
});
