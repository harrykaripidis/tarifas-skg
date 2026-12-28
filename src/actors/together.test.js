// All that a phone's graphics card is told about cars and walkers in one list.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';

Object.assign(globalThis, { location: { search: '?q=phone' }, matchMedia: () => ({ matches: false, addEventListener() {} }) });
const { together } = await import('./together.js');

const list = (n, size) => new THREE.InstancedBufferAttribute(new Float32Array(n * size), size);
function pool(one) {
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)).setAttribute('iPaint', list(4, 3)).setAttribute('iState', list(4, 4));
  const mesh = new THREE.InstancedMesh(g, new THREE.Material(), 4), lists = { instanceMatrix: mesh.instanceMatrix, iPaint: g.attributes.iPaint, iState: g.attributes.iState };
  return { g, mesh, lists, send: together(mesh, lists, one) };
}
/** What the shader gets for row i. */
const read = (mesh, name, i) => { const a = mesh.geometry.attributes[name]; return Array.from({ length: a.itemSize }, (_, k) => a.data.array[i * a.data.stride + a.offset + k]); };

test('the card gets what was written, in one list, and never into the one of the last two pictures', () => {
  const { g, mesh, lists, send } = pool(true), used = [];
  for (let turn = 1; turn < 8; turn++) {
    for (let i = 0; i < 3; i++) mesh.setMatrixAt(i, new THREE.Matrix4().makeTranslation(turn, i, 0)), lists.iPaint.setXYZ(i, turn, i, 1), lists.iState.setXYZW(i, 1, 2, turn, i);
    send(3);
    const { instanceMatrix: at, iPaint, iState, position } = mesh.geometry.attributes;
    assert.ok(at.data === iPaint.data && at.data === iState.data && position === g.attributes.position);
    assert.deepEqual([at.data.stride, at.data.updateRanges], [23, [{ start: 0, count: 69 }]]);
    for (let i = 0; i < 3; i++) assert.deepEqual([read(mesh, 'instanceMatrix', i).slice(12), read(mesh, 'iPaint', i), read(mesh, 'iState', i)], [[turn, i, 0, 1], [turn, i, 1], [1, 2, turn, i]]);
    assert.ok(!used.slice(-2).includes(at.data));
    used.push(at.data);
  }
  assert.equal(new Set(used).size, 3);
});
test('it takes no more memory than has been needed, and grows with the crowd', () => {
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)), mesh = new THREE.InstancedMesh(g, new THREE.Material(), 500), send = together(mesh, { instanceMatrix: mesh.instanceMatrix }, true), size = () => mesh.geometry.attributes.instanceMatrix.data.count;
  for (const [n, room] of [[1, 8], [8, 8], [9, 18], [3, 18], [300, 500], [500, 500]]) for (let turn = 0; turn < 4; turn++) {
    mesh.setMatrixAt(n - 1, new THREE.Matrix4().makeTranslation(n, turn, 0));
    send(n);
    assert.equal(size(), room);
    assert.deepEqual(read(mesh, 'instanceMatrix', n - 1).slice(12), [n, turn, 0, 1]);
  }
});
test('what the card holds for cars that are long gone goes, and the shape that others wear stays', () => {
  const { g, mesh, send } = pool(true), worn = new Set(), gone = [];
  g.setIndex([0, 1, 2]);
  for (let k = 0; k < 3; k++) send(1), worn.add(mesh.geometry);
  for (const w of worn) w.addEventListener('dispose', () => gone.push([...Object.keys(w.attributes).sort(), w.index]));
  for (let k = 0; k < 600; k++) send(0);
  assert.equal(gone.length, 0);
  send(0);
  assert.deepEqual(gone, Array(3).fill(['iPaint', 'iState', 'instanceMatrix', null]));
  assert.ok(g.index && g.attributes.position);
  send(2);
  assert.ok(!worn.has(mesh.geometry) && mesh.geometry.index === g.index && mesh.geometry.attributes.position === g.attributes.position);
});
test('a finer shape that comes later is worn from the next picture on', () => {
  const { g, mesh, send } = pool(true), finer = new THREE.BufferAttribute(new Float32Array(90), 3);
  send(1);
  g.setAttribute('position', finer);
  for (let k = 0; k < 3; k++) send(1), assert.equal(mesh.geometry.attributes.position, finer), assert.ok(mesh.geometry.attributes.iPaint.isInterleavedBufferAttribute);
});
test('elsewhere every list goes by itself, as it was', () => {
  const { g, mesh, lists, send } = pool(false);
  send(2);
  assert.equal(mesh.geometry, g);
  assert.ok(Object.values(lists).every((l) => l.version === 1));
});
