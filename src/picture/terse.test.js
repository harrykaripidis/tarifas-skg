import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { arrange, terse } from './terse.js';

const PLAIN = 0x1406, MATRIX = 0x8b5c, PICTURE = 0x8b5e, SHADOW = 0x8b62;

test('the pictures of all shaders come in the same order, behind the shadows, and the numbers before them stay as they were', () => {
  const seq = [['tOwn', PICTURE], ['b', PLAIN], ['tGrain', PICTURE], ['shadows', SHADOW], ['envMap', PICTURE], ['a', PLAIN], ['tNoise', PICTURE]].map(([id, type]) => ({ id, type }));
  arrange(seq, () => 0);
  assert.deepEqual(seq.map((u) => u.id), ['b', 'a', 'shadows', 'envMap', 'tNoise', 'tGrain', 'tOwn']);
});

test('a list goes to a shader once for each scene that is drawn, unless it is another one', () => {
  let frame = 1;
  const sent = [], one = [1], two = [2], u = { id: 'where', type: MATRIX, size: 3, setValue(gl, v) { sent.push([this.id, v[0]]); } }, single = { id: 'x', type: PLAIN, setValue() {} }, was = single.setValue;
  arrange([u, single], () => frame);
  assert.equal(single.setValue, was);
  u.setValue(null, one), u.setValue(null, one), u.setValue(null, two), u.setValue(null, one);
  one[0] = 5, frame++;
  u.setValue(null, one), u.setValue(null, one);
  assert.deepEqual(sent, [['where', 1], ['where', 2], ['where', 1], ['where', 5]]);
});

test('no shader is asked before three.js asks it, and then once', () => {
  let asked = 0;
  const all = { seq: [{ id: 'map', type: PICTURE }, { id: 'n', type: PLAIN }] }, p = { getUniforms() { asked++; return this === p && all; } }, programs = [];
  terse({ info: { programs, render: { frame: 0 } }, renderBufferDirect() {} });
  assert.equal(programs.push(p), 1);
  assert.equal(asked, 0);
  assert.equal(p.getUniforms(), all);
  assert.deepEqual(all.seq.map((u) => u.id), ['n', 'map']);
  assert.equal(p.getUniforms(), all);
  assert.deepEqual([asked, programs[0]], [2, p]);
});

test('for a shadow each kind of thing has a material of its own, always the same one, which three.js never has to look at anew, and with the side it asks for', () => {
  const drawn = [], renderer = { info: { programs: [], render: { frame: 0 } }, renderBufferDirect(...a) { drawn.push([this === renderer, a[3], a[3].side]); return 7; } }, g = new THREE.BoxGeometry(), wears = new THREE.MeshStandardMaterial();
  const one = new THREE.Mesh(g, wears), many = new THREE.InstancedMesh(g, wears, 2), painted = new THREE.InstancedMesh(g, wears, 2), mixed = new THREE.BatchedMesh(2, 24, 36, wears), special = new THREE.InstancedMesh(g, wears, 2), depth = new THREE.MeshDepthMaterial();
  painted.setColorAt(0, new THREE.Color()), (special.customDepthMaterial = new THREE.MeshDepthMaterial());
  terse(renderer);
  const shadow = (o, side, holes = 0, m = o.customDepthMaterial ?? depth) => ((m.side = side), (m.alphaTest = holes), renderer.renderBufferDirect(null, null, g, m, o, null));
  assert.equal(shadow(one, THREE.BackSide), 7);
  shadow(many, THREE.DoubleSide), shadow(painted, THREE.BackSide), shadow(mixed, THREE.BackSide), shadow(special, THREE.FrontSide), shadow(many, THREE.BackSide), shadow(one, THREE.DoubleSide, 0.45), shadow(one, THREE.FrontSide);
  renderer.renderBufferDirect(null, new THREE.Scene(), g, wears, many, null);
  assert.ok(drawn.every(([self]) => self));
  const [a, b, c, d, e, f, holes, again, h] = drawn.map((x) => x[1]);
  assert.deepEqual([e === special.customDepthMaterial, f === b, again === a, h === wears], [true, true, true, true]);
  assert.equal(new Set([a, b, c, d, e, holes]).size, 6);
  assert.ok([a, b, c, d, holes].every((m) => m.isMeshDepthMaterial));
  assert.deepEqual([holes.alphaTest, a.alphaTest, a.version, b.version], [0.45, 0, 0, 0]);
  assert.deepEqual(drawn.map((x) => x[2]), [THREE.BackSide, THREE.DoubleSide, THREE.BackSide, THREE.BackSide, THREE.FrontSide, THREE.BackSide, THREE.DoubleSide, THREE.FrontSide, THREE.FrontSide]);
});
