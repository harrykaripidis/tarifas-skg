// The bougatsa in the cab: how it gets less, where it lies, and when the driver has time for a piece.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';

const nothing = () => null, brush = new Proxy({}, { get: (_, k) => (k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : nothing), set: () => true });
Object.assign(globalThis, { matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: nothing, setItem() {}, removeItem() {} }, location: { search: '' }, document: { body: { classList: { add() {} } }, createElement: () => ({ getContext: () => brush, style: {} }), addEventListener() {} } });
const { CUT, opened, Pie } = await import('./bougatsa.js'), { bought, INSIDE, RIDES, SLICES } = await import('../game/bought.js');

const driver = () => {
  const heard = [];
  bought.clear(), bought.add('bougatsa');
  return Object.assign(Object.create(Pie.prototype), { pie: opened(), sugar: { visible: false, material: { color: new THREE.Color() } }, left: SLICES, wait: 1, heard, steps: null, fingers: { twin: { ready: true }, make() {} }, sound: (of) => heard.push(of), calm: () => false });
};
test('eight pieces lie in the paper and none in another, and each that is eaten is gone', () => {
  const all = opened(), [paper, pie] = all.children, box = (m) => (m.geometry.computeBoundingBox(), m.geometry.boundingBox);
  for (let i = 0; i < SLICES; i++) for (let k = 0; k < i; k++) assert.ok(Math.abs(CUT[i][0] - CUT[k][0]) > 0.034 || Math.abs(CUT[i][1] - CUT[k][1]) > 0.036, `${i} and ${k}`);
  assert.ok(box(paper).containsPoint(new THREE.Vector3(box(pie).min.x, 0.01, box(pie).min.z)) && box(paper).containsPoint(new THREE.Vector3(box(pie).max.x, 0.01, box(pie).max.z)), 'on the paper');
  const { normal: N, uv: U } = pie.geometry.attributes, tops = Array.from({ length: N.count }, (_, k) => k).filter((k) => N.getY(k) > 0.5);
  assert.ok(tops.length === SLICES * 25 && tops.every((k) => U.getX(k) >= 0.5 && U.getY(k) > 0.249), 'what looks up is the baked top with its sugar');
  const n = pie.geometry.index.count;
  for (const left of [8, 3, 1]) all.userData.show(left), assert.deepEqual([pie.visible, pie.geometry.drawRange.count], [true, (n / 8) * left]);
  all.userData.show(0), assert.equal(pie.visible, false);
  assert.ok((n + paper.geometry.index.count) / 3 < 2400, `${n / 3} triangles`);
});
test('one piece at a time: it leaves the paper with the hand, is eaten at the lips, and the hand goes back to the wheel', () => {
  const d = driver();
  d.plan();
  assert.deepEqual([d.goal.x < 0, d.goal.z < 0], [true, true], 'first the one that is nearest to the driver');
  const seen = [];
  for (const s of d.steps) s.does?.(), s.does && seen.push([s.to, !!d.taken, bought.slices]);
  assert.deepEqual([seen, d.heard, d.steps[0].to, d.steps.at(-1).to, d.steps.at(-1).back], [[['above', true, SLICES], ['lips', false, SLICES - 1]], ['paper', 'bite'], 'rim', 'rim', true]);
});
test('the more is eaten the more sugar there is, and it leaves with the passengers', () => {
  const d = driver(), sugar = [];
  for (let i = 0; i < SLICES; i++) d.update(0.1, true), sugar.push(d.sugar.material.opacity), bought.slice();
  assert.ok(sugar.every((v, i) => !i || v > sugar[i - 1]), sugar.join());
  for (let i = RIDES; i > 0; i--) d.update(0.1, true), assert.deepEqual([d.pie.visible, d.sugar.visible, d.sugar.material.opacity], [true, true, i / RIDES]), bought.sweep();
  d.update(0.1, true), assert.deepEqual([d.pie.visible, d.sugar.visible], [false, false]);
});
test('each filling is painted once and has its own look, and only the one with custard leaves sugar', () => {
  const made = [], real = globalThis.document.createElement;
  globalThis.document.createElement = () => ({ getContext: () => new Proxy({}, { get: (_, k) => brush[k], set: (_, k, v) => (k === 'fillStyle' && made.push(v), true) }) });
  const d = driver(), looks = {};
  globalThis.document.createElement = real;
  for (const inside of INSIDE) {
    bought.clear(), (bought.inside = inside), bought.add('bougatsa'), (made.length = 0);
    d.update(0.1, false), (looks[inside] = [...new Set(made)].filter((c) => /^#|255,253,248/.test(c)).length), (made.length = 0);
    d.update(0.1, false), assert.equal(made.length, 0, `${inside}: painted again in every picture`);
    assert.equal(d.sugar.material.color.getHex() === 0xffffff, inside === 'cream', inside);
    looks[inside + 'Sugar'] = bought.sugary;
  }
  assert.ok(looks.cream > looks.cheese + 1000 && looks.cream > looks.mince + 1000, 'no sugar on the salty ones');
  assert.deepEqual([looks.creamSugar, looks.cheeseSugar, looks.minceSugar], [RIDES, 1, 1]);
});
