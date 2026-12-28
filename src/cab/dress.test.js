// The one thing among what is bought that has a switch: the strip of blue lights, off and on again by a press on it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';

const kept = {}, none = () => {};
Object.assign(globalThis, { matchMedia: () => ({ matches: false, addEventListener: none }), localStorage: { getItem: (k) => kept[k] ?? null, setItem: (k, v) => void (kept[k] = v), removeItem: (k) => void delete kept[k] } });
globalThis.location = { search: '?q=high', href: 'http://x/', protocol: 'http:', host: 'x' };
const { Dress } = await import('./dress.js'), { Own } = await import('./own.js'), { bought, Bought } = await import('../game/bought.js');

test('the blue lights go off and on by a press on the strip, stay as they were left, and nobody else has such a switch', () => {
  bought.clear();
  const notes = [], own = new Own({ record: { note: (...n) => notes.push(n) } }, null);
  assert.equal(own.dim(), false);
  bought.add('lights');
  assert.deepEqual([own.dim(), bought.dim, new Bought().dim], [true, true, true], 'also in the next shift');
  assert.deepEqual([own.dim(), bought.dim, notes], [true, false, [['lights', { on: false }], ['lights', { on: true }]]]);
  own.dim(), bought.clear(), assert.equal(new Bought().dim, false);
});
test('a press counts on the strip and close beside it, and not where there is none', () => {
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 10), strip = new THREE.Group(), dress = new Dress({ camera }, null), near = [0.02, 0.02];
  camera.updateMatrixWorld();
  strip.userData.line = [-0.5, 0, 0.5].map((x) => new THREE.Vector3(x, 0, -1));
  assert.equal(dress.at(0, 0, near), false, 'they have none');
  dress.made.lights = new THREE.Group().add(strip);
  assert.deepEqual([[0, 0], [0.43, 0.015], [0, 0.03], [0.95, 0]].map(([x, y]) => dress.at(x, y, near)), [true, true, false, false]);
  strip.visible = false, assert.equal(dress.at(0, 0, near), false);
});
