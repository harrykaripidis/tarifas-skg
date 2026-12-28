import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

const nothing = () => null;
Object.assign(globalThis, { matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: nothing, setItem() {} }, document: { createElement: () => ({ getContext: nothing }) } });
globalThis.location = { search: '?q=high', href: 'http://x/', protocol: 'http:', host: 'x' };
const { Things } = await import('./kit.js');

const things = (max) => new Things(new THREE.Scene(), new THREE.MeshBasicMaterial(), { dish: new THREE.BoxGeometry(), cap: new THREE.SphereGeometry(1, 6, 4) }, max, new THREE.MeshBasicMaterial(), { H: () => 0, normal: (x, z, v) => v.set(0, 1, 0) });

test('what only decorates a street stops when there is enough of it, and a policeman still gets a cap', () => {
  const t = things(20), up = new THREE.Matrix4();
  let hung = 0;
  while (t.spare('dish', hung, 3, 0)) hung++;
  assert.equal(hung, 19, 'one place keeps the batch alive');
  const caps = Array.from({ length: 200 }, (_, k) => t.put('cap', k, 1, 5, 0, { s: 2 }));
  assert.ok(caps.every(Boolean));
  assert.equal(t.spare('dish', 0, 0, 0), null);
  t.mesh.getMatrixAt(caps[199].id, up);
  assert.deepEqual([up.elements[12], up.elements[14], up.elements[0]], [199, 5, 2]);
  t.mesh.getMatrixAt(1, up);
  assert.equal(up.elements[12], 0, 'and what was there before the batch grew is where it was');
  t.mesh.getMatrixAt(19, up);
  assert.equal(up.elements[12], 18);
  for (const it of caps) t.drop(it);
  assert.equal(t.spare('dish', 0, 0, 0), null, 'full of dishes as before');
  t.cull(0, 0, 1);
});
