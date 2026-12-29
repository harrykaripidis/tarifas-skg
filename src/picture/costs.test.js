// A phone that finds out by itself what its time goes into.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { APART, Costs, FIRST, layerOf, PARTS, sendings, single, BEFORE, sort, VISIT } from './costs.js';

/** A phone: how long a picture takes with the part that is tried, and the time that goes by. */
function phone(costs, takes, pictures, fit = () => true) {
  const late = []; // the card is two pictures behind
  for (let k = 0; k < pictures && !costs.over; k++) {
    late.push(takes(costs.part, k));
    costs.next(late.length > 2 ? late.shift() : late[0], 20, costs.part ? 300 : 260, 5e5, fit(k));
  }
}

test('what a part costs is the difference it makes, also while the phone gets slower', () => {
  const said = [], costs = new Costs({ parts: ['trees', 'shadows'], tell: (o) => said.push(o) });
  phone(costs, (part, k) => 100 + k * 0.05 + (part === 'trees' ? 18 : part === 'shadows' ? -12 : 0), 2000);
  assert.deepEqual(said.map((o) => o.part), ['trees', 'shadows']);
  assert.ok(Math.abs(said[0].ms[1] - said[0].ms[0] - 18) < 1.5, `${said[0].ms}`);
  assert.ok(Math.abs(said[1].ms[1] - said[1].ms[0] + 12) < 1.5, `${said[1].ms}`);
  assert.deepEqual([said[0].page, said[0].tris], [[20, 20], [500, 500]]);
  assert.ok(said[0].calls[0] < 270 && said[0].calls[1] > 290);
  assert.ok(costs.over);
});
test('it tries a few things at a visit, one after the other, with time to drive in between', () => {
  const begun = [], costs = new Costs({ tell() {}, begins: (p) => begun.push(p) });
  let tried = 0, all = 0;
  phone(costs, (part) => (all++, part && tried++, 100), 5000);
  assert.equal(new Set(begun).size, VISIT);
  assert.ok(begun.every((p) => PARTS.includes(p)));
  assert.ok(tried / all < 0.3, `${tried} of ${all}`);
});
test('a picture that took a second does not count, nor does its dozen, and it leaves off when there are many or nobody drives', () => {
  const said = [], costs = new Costs({ parts: ['cab', 'mirror'], tell: (o) => said.push(o) });
  phone(costs, (part, k) => (k === 120 || k === 150 ? 5000 : part ? 130 : 100), 1500);
  assert.deepEqual(said.map((o) => [o.part, ...o.ms]), [['cab', 100, 130], ['mirror', 100, 130]]);
  const stuck = new Costs({ parts: ['cab'], tell: () => assert.fail() });
  phone(stuck, (part, k) => (k % 9 ? 100 : 1500), 3000);
  assert.ok(stuck.over);
  const idle = new Costs({ parts: ['cab'], tell: () => assert.fail() });
  phone(idle, () => 100, 1000, () => false);
  assert.equal(idle.part, null);
  phone(idle, () => 100, 150), phone(idle, () => 100, 3, () => false);
  assert.ok(idle.over);
});
test('at the next visit it tries what it has not tried yet, and in the end nothing', () => {
  let known = [];
  for (let visit = 0; visit < Math.ceil(PARTS.length / VISIT); visit++) phone(new Costs({ known: [...known], tell: (o) => known.push(o.part) }), () => 100, 5000);
  assert.deepEqual(known.sort(), [...PARTS].sort());
  assert.ok(new Costs({ known }).over);
});
test('what no phone has told us about comes first, and then the rest', () => {
  const tries = (known) => new Costs({ known }).parts;
  assert.deepEqual(tries([]).slice(0, 1), BEFORE);
  assert.ok(tries([]).slice(1).every((p) => FIRST.includes(p)));
  const next = tries(['third', 'mips', 'sent', 'calls', 'cab', 'air']);
  assert.deepEqual([next.slice(0, 2).sort(), next.length], [['glow', 'small'], VISIT]);
  assert.ok(next.slice(2).every((p) => PARTS.includes(p) && ![...BEFORE, ...FIRST, 'cab', 'air'].includes(p)));
});
test('how late the card is belongs to one trial, and no other tells it', () => {
  const said = [], costs = new Costs({ parts: ['third', 'cab'], tell: (o) => said.push(o) });
  assert.ok(costs.timing);
  for (let k = 0; k < 2000 && !costs.over; k++) assert.equal(costs.late, !!costs.now && !said.length), costs.next(50, 28, 180, 5e5, true, costs.part ? 80 : 130);
  assert.deepEqual(said.map((o) => [o.part, o.late]), [['third', [130, 80]], ['cab', undefined]]);
});
test('the numbers sent for nothing all go again with every picture', () => {
  const { all, change, dispose } = sendings(), lists = all.children.flatMap((m) => Object.values(m.geometry.attributes).filter((a) => a.isInstancedBufferAttribute));
  change(), change();
  assert.equal(lists.length, 36);
  assert.ok(lists.every((l) => l.version === 2));
  dispose();
});
test('for a while every call draws one triangle, and then all of them again', () => {
  const said = [], gl = new (class { drawElements(...a) { said.push(a); } drawArrays(...a) { said.push(a); } drawElementsInstanced(...a) { said.push(a); } drawArraysInstanced(...a) { said.push(a); } getExtension() { return null; } })(), draw = () => (gl.drawElements(4, 90, 5, 12), gl.drawArrays(4, 6, 90), gl.drawElementsInstanced(4, 90, 5, 12, 7), gl.drawArraysInstanced(4, 6, 90, 7));
  const back = single(gl);
  draw(), back(), draw();
  assert.deepEqual(said, [[4, 3, 5, 12], [4, 6, 3], [4, 3, 5, 12, 1], [4, 6, 3, 1], [4, 90, 5, 12], [4, 6, 90], [4, 90, 5, 12, 7], [4, 6, 90, 7]]);
});
test('many parts in one call are one call then, with one triangle', () => {
  const said = [], many = new (class { multiDrawElementsWEBGL(mode, counts, a, type, starts, b, n) { said.push(Array.from({ length: n }, (_, k) => [starts[b + k], counts[a + k]])); } })();
  const draw = () => many.multiDrawElementsWEBGL(4, counts, 0, 5, new Int32Array([12, 40]), 0, 2), counts = new Int32Array([90, 30]), back = single({ getExtension: () => many });
  draw(), back(), draw();
  assert.deepEqual(said, [[[12, 3]], [[12, 90], [40, 30]]]);
});
test('a camera that looks at one part sees that part and every light, and the others see what they saw', () => {
  const scene = new THREE.Scene(), eyes = new THREE.PerspectiveCamera(), leaves = new THREE.Material(), road = new THREE.Material(), mesh = (m) => new THREE.Mesh(new THREE.BufferGeometry(), m), own = (o, l) => (o.layers.set(l), o);
  eyes.layers.enable(3);
  const all = [mesh(leaves), mesh(road), mesh(new THREE.Material()), own(mesh(new THREE.Material()), 3), own(mesh(road), 4), new THREE.DirectionalLight()], sees = () => all.map((o) => +o.layers.test(eyes.layers)).join(''), look = (part) => (eyes.layers.set(layerOf(part)), sees());
  scene.add(new THREE.Group().add(all[0]), ...all.slice(1));
  assert.equal(sees(), '111101');
  for (let k = 0; k < 2; k++) sort(scene, eyes, { trees: [leaves], ground: [road] }, [all[3]]);
  assert.equal(sees(), '111101');
  assert.deepEqual(['none', 'trees', 'ground', 'rest'].map(look), ['000101', '100101', '010101', '001101']);
  assert.ok(APART.every((p) => layerOf(p) < 32));
});
